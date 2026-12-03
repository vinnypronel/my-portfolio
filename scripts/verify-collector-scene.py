"""Reimport the shipped GLB and check the animation contract in Blender."""
import bpy, json, math
from pathlib import Path
from mathutils import Vector
ROOT=Path(__file__).resolve().parents[1]
bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(use_global=False)
bpy.ops.import_scene.gltf(filepath=str(ROOT/'public/hobbies/gramophone.glb'))
required=['Record Pivot','Tonearm Pivot','Horn mount','Horn mounting collar','Horn stem','Horn ferrule','Scalloped satin-black horn','Rolled scalloped bell lip']
for name in required: assert bpy.data.objects.get(name),name
for name in ['Record Pivot','Tonearm Pivot']:
    o=bpy.data.objects[name]
    assert abs(o.rotation_euler.x)<1e-5 and abs(o.rotation_euler.y)<1e-5 and abs(o.rotation_euler.z)<1e-5,name+' changed rest rotation'
    bpy.context.view_layer.update()
    axis=(o.matrix_world.to_3x3()@Vector((0,0,1))).normalized()
    assert axis.dot(Vector((0,0,1)))>.999,name+' nonvertical axis'
    before=o.matrix_world.translation.copy(); o.rotation_euler.z+=.4; bpy.context.view_layer.update()
    assert (o.matrix_world.translation-before).length<1e-6
    o.rotation_euler.z-=.4
assert not bpy.data.objects.get('Record Shelf')
assert not bpy.data.objects.get('Naruto collectible')
assert not bpy.data.objects.get('Baseball bat')
assert not any('card' in o.name.lower() or 'Sports display' in o.name for o in bpy.context.scene.objects)
for name in ['Tabby Cat','Tabby Head','Tabby Tail','Tabby Reach Paw']:
    assert bpy.data.objects.get(name), name
assert bpy.data.objects['Tabby Reach Paw'].parent == bpy.data.objects['Tabby Cat']
assert not [o for o in bpy.context.scene.objects if o.type in {'LIGHT','CAMERA'}]
report={'requiredNodes':required,'nodes':[o.name for o in bpy.context.scene.objects], 'triangles':sum(len(o.data.loop_triangles) for o in bpy.context.scene.objects if o.type=='MESH')}
for o in bpy.context.scene.objects:
    if o.type=='MESH': o.data.calc_loop_triangles()
report['triangles']=sum(len(o.data.loop_triangles) for o in bpy.context.scene.objects if o.type=='MESH')
(ROOT/'.local/hobbies-source/validation.json').write_text(json.dumps(report,indent=2))
print('PASS: names, parenting, pivot rest rotations, vertical spin/swing axes, removed tabletop props, no cameras/lights;',report['triangles'],'triangles')
