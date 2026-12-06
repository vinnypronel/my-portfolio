"""Run with Blender 4.5 --background --python scripts/build-collector-scene.py.
Original input is kept in .local/hobbies-source/original.glb, never overwritten.
Coordinates in helpers use the web scene's Y-up convention.
"""
import bpy, math, json, random
from pathlib import Path
from mathutils import Vector, Matrix
from bpy_extras.object_utils import world_to_camera_view

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'public/hobbies'
WORK = ROOT / '.local/hobbies-source'
random.seed(17)
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)
bpy.ops.import_scene.gltf(filepath=str(WORK / 'original.glb'))
original = list(bpy.context.scene.objects)
def xyz(p): return Vector((p[0], -p[2], p[1]))
def empty(name, pos=(0,0,0)):
    o=bpy.data.objects.new(name,None); bpy.context.collection.objects.link(o); o.location=xyz(pos); return o
gram=empty('Gramophone assembly')
for o in original:
    if not o.parent: o.parent=gram
gram.scale=(1.18,)*3

def material(name, color, rough=.55, metal=0):
    m=bpy.data.materials.new(name); m.diffuse_color=(*color,1); m.use_nodes=True
    p=m.node_tree.nodes.get('Principled BSDF'); p.inputs['Base Color'].default_value=(*color,1)
    p.inputs['Roughness'].default_value=rough; p.inputs['Metallic'].default_value=metal
    return m
graphite=material('Table | matte graphite',(.055,.062,.069),.75)
metal=material('Hardware | brushed graphite',(.16,.18,.19),.4,.8)
oak=material('Shelf | natural oak veneer',(.33,.24,.15),.72)
black=material('Props | soft black',(.018,.022,.026),.8)
cream=material('Props | warm paper',(.76,.73,.66),.8)
teal=material('Props | petrol teal',(.025,.16,.17),.65)
orange=material('Figure | muted orange',(.65,.19,.035),.68)
skin=material('Figure | warm skin',(.62,.42,.27),.75)
hair=material('Figure | sandy hair',(.65,.48,.18),.7)
acrylic=material('Props | clear acrylic',(.7,.78,.8),.12)
acrylic.node_tree.nodes.get('Principled BSDF').inputs['Transmission Weight'].default_value=.9
acrylic.node_tree.nodes.get('Principled BSDF').inputs['IOR'].default_value=1.45

def finish(o,name,mat,parent=None):
    o.name=name; o.data.materials.clear(); o.data.materials.append(mat)
    if parent: o.parent=parent
    return o
def box(name,pos,size,mat,parent=None,bevel=.02):
    bpy.ops.mesh.primitive_cube_add(size=1,location=xyz(pos)); o=bpy.context.object
    o.scale=(size[0],size[2],size[1]); bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    if bevel:
        mod=o.modifiers.new('Soft machined edges','BEVEL'); mod.width=bevel; mod.segments=2
        o.modifiers.new('Weighted corner normals','WEIGHTED_NORMAL')
    return finish(o,name,mat,parent)
def cylinder(name,pos,r,depth,mat,parent=None,vertices=32):
    bpy.ops.mesh.primitive_cylinder_add(vertices=vertices,radius=r,depth=depth,location=xyz(pos))
    o=finish(bpy.context.object,name,mat,parent)
    for p in o.data.polygons: p.use_smooth=True
    return o
def rod(name,a,b,r,mat,parent=None,r2=None):
    a,b=xyz(a),xyz(b); d=b-a
    bpy.ops.mesh.primitive_cone_add(vertices=20,radius1=r,radius2=r if r2 is None else r2,depth=d.length,location=(a+b)/2)
    o=finish(bpy.context.object,name,mat,parent); o.rotation_euler=d.to_track_quat('Z','Y').to_euler(); return o
def sphere(name,pos,scale,mat,parent=None):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=16,ring_count=8,location=xyz(pos)); o=bpy.context.object
    o.scale=(scale[0],scale[2],scale[1]); bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    return finish(o,name,mat,parent)

# Small embedded roughness textures, including visible veneer grain.
def texture(mat,kind):
    n=256; im=bpy.data.images.new(mat.name+' texture',width=n,height=n)
    pixels=[]
    for y in range(n):
        for x in range(n):
            noise=random.random()
            if kind=='oak':
                v=.85+.13*math.sin(y*.65+math.sin(x*.035)*2)+.04*noise
                c=(.48*v,.36*v,.23*v)
            else:
                v=(.42+.19*noise) if kind=='felt' else (.4+.12*math.sin(y*2.7)+.05*noise)
                c=(v,v,v)
            pixels.extend((*c,1))
    im.pixels=pixels; im.filepath_raw=str(WORK/(kind+'.jpg')); im.file_format='JPEG'; im.save(); im.pack()
    if kind!='oak': im.colorspace_settings.name='Non-Color'
    t=mat.node_tree.nodes.new('ShaderNodeTexImage'); t.image=im
    p=mat.node_tree.nodes.get('Principled BSDF')
    mat.node_tree.links.new(t.outputs['Color'],p.inputs['Base Color' if kind=='oak' else 'Roughness'])
texture(oak,'oak'); texture(metal,'brushed')
for m in list(bpy.data.materials):
    if m.name.startswith('Horn |') or m.name=='Horn rim | dark titanium': texture(m,'brushed')
felt=bpy.data.objects.get('Platter felt mat')
if felt:
    fm=material('Platter | textured felt',(.025,.03,.03),.95); texture(fm,'felt'); felt.data.materials.clear(); felt.data.materials.append(fm)

# Expand the bell and lip coherently around the stem foot, preserving their names.
bpy.context.view_layer.update()
anchor=xyz((-1.08,.948,-1))
for name in ['Scalloped satin-black horn','Rolled scalloped bell lip']:
    o=bpy.data.objects[name]; inv=o.matrix_world.inverted()
    for v in o.data.vertices:
        w=o.matrix_world@v.co; w=anchor*1.18+(w-anchor*1.18)*1.1; v.co=inv@w

table=empty('Collector table')
box('Graphite tabletop',(1,-.13,0),(7.6,.22,4.05),graphite,table,.065)
box('Thin metal tabletop edge',(1,-.245,0),(7.62,.035,4.07),metal,table,.015)
for i,(x,z) in enumerate([(-2.35,-1.65),(4.35,-1.65),(-2.35,1.65),(4.35,1.65)]):
    rod(f'Tapered table leg {i+1}',(x+(-.12 if x<0 else .12),-2.45,z),(x,-.25,z),.055,metal,table,.095)
    cylinder(f'Rubber table foot {i+1}',(x+(-.12 if x<0 else .12),-2.46,z),.065,.04,black,table)

# Voxel tabby companion; the reaching paw is a named runtime rig.
fur=material('Tabby | warm brown',(.095,.068,.043),.92)
stripe=material('Tabby | dark stripes',(.018,.014,.010),.94)
muzzle=material('Tabby | cream muzzle',(.28,.23,.17),.93)
pink=material('Tabby | muted nose',(.38,.17,.15),.85)
eye=material('Tabby | amber eyes',(.58,.39,.09),.65)
cat=empty('Tabby Cat',(2.8,0,-.30))
def voxel(name,pos,size,mat,parent=cat): return box(name,pos,size,mat,parent,0)
voxel('Tabby seated body',(0,.61,0),(.64,.88,.60),fur)
voxel('Tabby chest bib',(-.03,.72,.306),(.36,.48,.015),muzzle)
for side in [-1,1]:
    voxel(f'Tabby hind haunch {side}',(side*.30,.29,-.03),(.30,.40,.48),fur)
    voxel(f'Tabby hind paw {side}',(side*.27,.105,.24),(.29,.21,.36),muzzle)
    for i in range(3):
        voxel(f'Tabby flank stripe {side} {i}',(side*.326,.44+i*.19,-.02),(.014,.07,.48),stripe)
head=empty('Tabby Head',(0,1.24,.06)); head.parent=cat
voxel('Tabby square head',(0,0,0),(.72,.57,.62),fur,head)
for side in [-1,1]:
    voxel(f'Tabby ear base {side}',(side*.25,.35,-.08),(.22,.24,.25),fur,head)
    voxel(f'Tabby ear tip {side}',(side*.28,.50,-.09),(.12,.12,.18),stripe,head)
    voxel(f'Tabby inner ear {side}',(side*.25,.36,.051),(.12,.13,.01),pink,head)
    voxel(f'Tabby eye {side}',(side*.19,.035,.317),(.13,.14,.025),eye,head)
    voxel(f'Tabby pupil {side}',(side*.19,.035,.334),(.044,.12,.012),black,head)
    voxel(f'Tabby eye glint {side}',(side*.17,.075,.343),(.025,.025,.01),cream,head)
    voxel(f'Tabby cheek {side}',(side*.105,-.14,.35),(.20,.14,.12),muzzle,head)
    for i in range(2):
        voxel(f'Tabby cheek stripe {side} {i}',(side*.30,-.07-i*.10,.316),(.10,.035,.014),stripe,head)
voxel('Tabby nose',(0,-.105,.42),(.09,.065,.05),pink,head)
voxel('Tabby mouth',(0,-.205,.413),(.065,.025,.018),stripe,head)
for i in [-1,0,1]:
    voxel(f'Tabby forehead stripe {i}',(i*.12,.22,.316),(.055,.13 if i else .18,.016),stripe,head)
# One resting front leg, and a separate paw the page aims at the pickup handle.
voxel('Tabby resting foreleg',(.20,.48,.29),(.18,.65,.20),fur)
voxel('Tabby resting forepaw',(.20,.17,.34),(.22,.18,.26),muzzle)
paw=empty('Tabby Reach Paw',(-.30,.99,.24)); paw.parent=cat
voxel('Tabby reaching foreleg',(0,-.26,0),(.18,.52,.18),fur,paw)
voxel('Tabby reaching paw',(0,-.55,.025),(.23,.18,.25),muzzle,paw)
for i in range(3): voxel(f'Tabby arm stripe {i}',(0,-.10-i*.14,.096),(.185,.045,.012),stripe,paw)
tail=empty('Tabby Tail',(.26,.23,-.24)); tail.parent=cat
# A single exposed-surface voxel mesh: no overlapping coplanar cube faces.
cells={(1,0,0),(2,0,0),(3,0,0),(3,1,0),(3,2,0),(3,3,0),(2,3,0)}
verts=[]; faces=[]; colors=[]; step=.16
sides=[((1,0,0),[(1,0,0),(1,1,0),(1,1,1),(1,0,1)]),((-1,0,0),[(0,0,1),(0,1,1),(0,1,0),(0,0,0)]),((0,1,0),[(0,1,0),(0,1,1),(1,1,1),(1,1,0)]),((0,-1,0),[(0,0,1),(0,0,0),(1,0,0),(1,0,1)]),((0,0,1),[(1,0,1),(1,1,1),(0,1,1),(0,0,1)]),((0,0,-1),[(0,0,0),(0,1,0),(1,1,0),(1,0,0)])]
for cell in sorted(cells):
    for normal,corners in sides:
        if tuple(cell[i]+normal[i] for i in range(3)) in cells: continue
        base=len(verts)
        verts.extend(xyz(tuple((cell[i]+c[i]-.5)*step for i in range(3))) for c in corners)
        faces.append(tuple(base+i for i in range(4))); colors.append((cell[0]+cell[1])%2)
mesh=bpy.data.meshes.new('Tabby seamless voxel tail'); mesh.from_pydata(verts,[],faces); mesh.update()
obj=bpy.data.objects.new('Tabby striped tail surface',mesh); bpy.context.collection.objects.link(obj); obj.parent=tail
mesh.materials.append(fur); mesh.materials.append(stripe)
for face,mat in zip(mesh.polygons,colors): face.material_index=mat

# Cabinet fasteners and control knurling are authored in original local units.
for i,(x,z) in enumerate([(-1.72,-1.12),(1.72,-1.12),(-1.72,1.12),(1.72,1.12)]):
    cylinder(f'Deck screw {i+1}',(x,.665,z),.027,.012,metal,gram,16)
    box(f'Deck screw slot {i+1}',(x,.672,z),(.032,.004,.006),black,gram,.001)
for i in range(32):
    a=i*math.tau/32
    cylinder(f'Speed dial knurl {i+1}',(.747+.105*math.cos(a),.71,.88+.105*math.sin(a)),.006,.035,metal,gram,8)

# A cable follows the pickup; all added details inherit the tonearm pivot.
arm=bpy.data.objects['Tonearm Pivot']
for i in range(12):
    t=i/11
    sphere(f'Tonearm wrapped grip {i+1}',(-.20-t*.20,.055,.06+t*.10),(.026,.025,.026),black,arm)
curve=bpy.data.curves.new('Pickup cable path','CURVE'); curve.dimensions='3D'; curve.bevel_depth=.008; curve.bevel_resolution=2
path=curve.splines.new('BEZIER'); path.bezier_points.add(3)
for point,co in zip(path.bezier_points,[(0,.025,0),(-.25,.035,.15),(-.6,.02,.36),(-.86,.01,.56)]):
    point.co=xyz(co); point.handle_left_type=point.handle_right_type='AUTO'
cable=bpy.data.objects.new('Tidy tonearm cable',curve); bpy.context.collection.objects.link(cable); cable.parent=arm; curve.materials.append(black)
bpy.ops.object.select_all(action='DESELECT'); cable.select_set(True); bpy.context.view_layer.objects.active=cable; bpy.ops.object.convert(target='MESH')
weight=bpy.data.objects['Counterweight']
for i in range(4):
    bpy.ops.mesh.primitive_torus_add(major_radius=.083,minor_radius=.0025,major_segments=32,minor_segments=6)
    ring=finish(bpy.context.object,f'Counterweight etched ring {i+1}',black,weight); ring.location=(0,0,(i-1.5)*.025)
# Apply static transforms only; preserve both authored pivot rest rotations.
for o in list(bpy.context.scene.objects):
    if o.type=='MESH':
        bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active=o
        bpy.ops.object.transform_apply(location=False,rotation=True,scale=True)
bpy.ops.object.select_all(action='SELECT')
bpy.ops.export_scene.gltf(filepath=str(OUT/'gramophone.glb'),export_format='GLB',use_selection=True,export_apply=True,export_cameras=False,export_lights=False,export_yup=True)

scene=bpy.context.scene
bpy.ops.object.camera_add(location=xyz((-7,7,12))); camera=bpy.context.object; camera.name='Poster camera'
camera.rotation_euler=(xyz((.85,.75,0))-camera.location).to_track_quat('-Z','Y').to_euler()
camera.data.type='ORTHO'; camera.data.ortho_scale=10.6; scene.camera=camera
scene.render.resolution_x=1800; scene.render.resolution_y=1500; scene.render.resolution_percentage=100
scene.render.film_transparent=True; scene.render.engine='CYCLES'; scene.cycles.samples=32
scene.cycles.use_denoising=True
scene.world.color=(.22,.22,.22)
for name,pos,power,size in [('Key',(-3,7,6),1900,6),('Rim',(4,5,-4),1500,5),('Fill',(-6,2,-1),1000,5)]:
    bpy.ops.object.light_add(type='AREA',location=xyz(pos)); o=bpy.context.object; o.name=name; o.data.energy=power; o.data.shape='DISK'; o.data.size=size; o.rotation_euler=(xyz((0,1,0))-o.location).to_track_quat('-Z','Y').to_euler()
record=bpy.data.objects['Record Pivot']; arm=bpy.data.objects['Tonearm Pivot']
rest=arm.rotation_euler.copy(); arm.rotation_euler.z+=.94
for o in [record,*record.children_recursive]: o.hide_render=True
bpy.context.view_layer.update()
points=[world_to_camera_view(scene,camera,record.matrix_world@Vector((1.02*math.cos(a*math.tau/256),1.02*math.sin(a*math.tau/256),.037))) for a in range(256)]
bounds=dict(left=min(p.x for p in points)*100,top=(1-max(p.y for p in points))*100,width=(max(p.x for p in points)-min(p.x for p in points))*100,height=(max(p.y for p in points)-min(p.y for p in points))*100)
(WORK/'projection.json').write_text(json.dumps(bounds,indent=2))
bpy.ops.wm.save_as_mainfile(filepath=str(OUT/'gramophone.blend'))
scene.render.image_settings.file_format='WEBP'; scene.render.image_settings.color_mode='RGBA'; scene.render.image_settings.quality=90; scene.render.filepath=str(OUT/'gramophone.webp')
bpy.ops.render.render(write_still=True)

print('PROJECTION',json.dumps(bounds))

# Independent floor-standing rack for the interactive album collection.
# Its orthographic slot projections drive DOM buttons, retaining keyboard and
# record-flight behavior without requiring another WebGL context.
bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(use_global=False)
rack=empty('Floor record stand')
box('Rack plinth',(0,.16,0),(3.5,.20,2.45),oak,rack,.035)
for side in [-1,1]:
    # Solid wedge side panels, high at the back and low at the front.
    x=side*1.70; verts=[]
    for xx in [x-.045,x+.045]:
        verts += [xyz((xx,.20,1.23)),xyz((xx,.20,-1.23)),xyz((xx,4.10,-1.23)),xyz((xx,.7,1.23))]
    mesh=bpy.data.meshes.new('Oak wedge panel'); mesh.from_pydata(verts,[],[(0,3,2,1),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]); mesh.update()
    ob=bpy.data.objects.new(f'Rack sloped side {side}',mesh); bpy.context.collection.objects.link(ob); finish(ob,ob.name,oak,rack)
    bevel=ob.modifiers.new('Veneer edge rounding','BEVEL'); bevel.width=.015; bevel.segments=2
    # Generated coordinates give the veneer a continuous grain on the panels.
    bpy.context.view_layer.objects.active=ob; ob.select_set(True)
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(); bpy.ops.object.mode_set(mode='OBJECT'); ob.select_set(False)
for tier in range(4):
    y=.42+tier*.87; z=.91-tier*.61
    box(f'Rack tier {tier+1} floor',(0,y,z),(3.32,.07,.64),oak,rack,.012)
    box(f'Rack tier {tier+1} front lip',(0,y+.13,z+.29),(3.40,.27,.065),oak,rack,.012)
    box(f'Rack tier {tier+1} back',(0,y+.55,z-.28),(3.30,1.1,.055),oak,rack,.012)
for i,(x,z) in enumerate([(-1.4,-.95),(1.4,-.95),(-1.4,.95),(1.4,.95)]):
    cylinder(f'Rack caster {i+1}',(x,.045,z),.10,.10,black,rack)
bpy.ops.object.select_all(action='SELECT')
bpy.ops.export_scene.gltf(filepath=str(OUT/'record-stand.glb'),export_format='GLB',use_selection=True,export_apply=True,export_cameras=False,export_lights=False)
bpy.ops.object.camera_add(location=xyz((-4.3,4.7,11)))
camera=bpy.context.object; camera.rotation_euler=(xyz((0,2,0))-camera.location).to_track_quat('-Z','Y').to_euler(); camera.data.type='ORTHO'; camera.data.ortho_scale=5.3; scene.camera=camera
scene.render.resolution_x=1500; scene.render.resolution_y=1500
for name,pos,power,size in [('Rack key',(-3,7,6),1100,5),('Rack fill',(4,4,2),700,4)]:
    bpy.ops.object.light_add(type='AREA',location=xyz(pos)); o=bpy.context.object; o.name=name; o.data.energy=power; o.data.size=size; o.rotation_euler=(xyz((0,2,0))-o.location).to_track_quat('-Z','Y').to_euler()
bpy.context.view_layer.update()
def project(p):
    v=world_to_camera_view(scene,camera,xyz(p)); return Vector((v.x,1-v.y))
layouts={}
for columns in [1,2,3,4]:
    slots=[]; size=min(.90,3.12/columns-.14)
    for row in range(4):
        tier=3-row; y=.42+tier*.87; z=.91-tier*.61
        for col in range(columns):
            x=(col-(columns-1)/2)*(3.12/columns)
            # Sleeves lean back 17 degrees, resting behind each retaining lip.
            bottom=y+.055; front=z+.235; rise=size*math.cos(math.radians(17)); back=size*math.sin(math.radians(17))
            a=project((x-size/2,bottom+rise,front-back)); b=project((x+size/2,bottom+rise,front-back)); c=project((x-size/2,bottom,front))
            u=b-a; v=c-a; w=u.x
            slots.append({'left':round(a.x*100,5),'top':round(a.y*100,5),'width':round(w*100,5),'matrix':[1,round(u.y/w,6),round(v.x/w,6),round(v.y/w,6),0,0]})
    layouts[str(columns)]=slots
(ROOT/'components/hobbies/record-stand-layout.json').write_text(json.dumps(layouts,indent=2)+'\n')
scene.render.filepath=str(OUT/'record-stand.webp')
bpy.ops.wm.save_as_mainfile(filepath=str(OUT/'record-stand.blend'))
bpy.ops.render.render(write_still=True)

# Render the retaining lips as a foreground layer so sleeves sit inside bins.
for o in scene.objects:
    if o.type=='MESH': o.hide_render='front lip' not in o.name
scene.render.filepath=str(OUT/'record-stand-front.webp')
bpy.ops.render.render(write_still=True)
