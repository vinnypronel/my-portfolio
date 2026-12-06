import * as T from "three";

export function mountClaptrap(host: HTMLElement, button: HTMLButtonElement, pause: HTMLButtonElement) {
  const renderer = new T.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-3.2, 3.2, 2.4, -2.4, .1, 30);
  camera.position.set(0, 3.4, 11);
  camera.lookAt(0, 1.68, 0);
  const sun = new T.DirectionalLight(0xffecd0, 3);
  sun.position.set(-4, 6, 5);
  scene.add(sun, new T.HemisphereLight(0xfffaff, 0xd6b380, 1.9));

  const ink = 0x222632, steel = 0x596272, silver = 0xb0b9bb, gold = 0xefae23, ivory = 0xf4eed6;
  const materials = new Map<number, T.MeshStandardMaterial>();
  const edges = new T.LineBasicMaterial({color: 0x24222a});
  function group(parent: T.Object3D, x = 0, y = 0, z = 0) {
    const g = new T.Group();
    parent.add(g);
    g.position.set(x,y,z);
    return g;
  }
  function part(g: T.Object3D, color: number, shape: T.BufferGeometry, x: number, y: number, z: number, outline = false) {
    if (!materials.has(color)) materials.set(color, new T.MeshStandardMaterial({color, roughness:.63}));
    const mesh = new T.Mesh(shape, materials.get(color)!);
    mesh.position.set(x,y,z);
    if (outline) mesh.add(new T.LineSegments(new T.EdgesGeometry(shape, 35),edges));
    g.add(mesh);
    return mesh;
  }
  const box = (g:T.Object3D,c:number,x:number,y:number,z:number,w:number,h:number,d:number,outline=false) =>
    part(g,c,new T.BoxGeometry(w,h,d),x,y,z,outline);
  function disc(g:T.Object3D,c:number,x:number,y:number,z:number,r:number,d:number,axle=false) {
    const mesh = part(g,c,new T.CylinderGeometry(r,r,d,32),x,y,z);
    if (axle) mesh.rotation.z = Math.PI/2;
    else mesh.rotation.x = Math.PI/2;
    return mesh;
  }
  // Grain follows the length of the board on both the top and front.
  const grain = document.createElement("canvas");
  grain.width = 768;
  grain.height = 128;
  const ctx = grain.getContext("2d")!;
  ctx.fillStyle = "#ad7043";
  ctx.fillRect(0, 0, 768, 128);
  for (let i = -5; i < 135; i++) {
    ctx.strokeStyle = i % 3 ? "#51250930" : "#ffd09066";
    ctx.beginPath();
    for (let x = 0; x <= 768; x += 6) {
      const knot = Math.exp(-((x - 520) ** 2) / 7800);
      ctx.lineTo(x, i + 2 * Math.sin(x / 95 + i / 11) + Math.sin(i * 7)
        + 7 * knot * Math.sin((i - 34) / 9));
    }
    ctx.stroke();
  }
  const wood = new T.CanvasTexture(grain);
  wood.colorSpace = T.SRGBColorSpace;
  box(scene,0xfff7ed,0,-.13,0,5.98,.26,1.55,true).material.map = wood;
  box(scene,0x754323,0,-.28,0,5.85,.05,1.48);
  for (const side of [-1,1]) {
    box(scene,ink,side*2.33,-.39,-.12,.16,.23,.75,true);
    disc(scene,steel,side*2.33,-.13,.783,.036,.022);
  }
  const shadow = group(scene,0,.004);
  for (let i=1;i<=8;i++) {
    const patch = part(shadow,0x311806,new T.CircleGeometry(i*.135,36),0,0,0);
    patch.rotation.x=-Math.PI/2;
    patch.scale.y=.55;
    Object.assign(patch.material,{transparent:true,opacity:.11,depthWrite:false});
  }
  const bot = group(scene,0,.45);
  const wheel = group(bot);
  disc(wheel,ink,0,0,0,.43,.39,true);
  for(let i=0;i<20;i++) {
    const a=i*Math.PI/10;
    box(wheel,0x363a41,0,.427*Math.cos(a),.427*Math.sin(a),.41,.046,.083).rotation.x=a;
  }
  const body = group(bot);
  for(const s of [-1,1]) {
    disc(wheel,steel,s*.21,0,0,.29,.045,true);
    box(body,ink,s*.265,.31,0,.082,.65,.15);
    disc(body,gold,s*.28,0,0,.12,.085,true);
  }
  // Continuous tapered shell, split at the painted stripe and bumper.
  const width = (y:number) => 1.04 + (y-.54)*.37;
  function panel(low:number,high:number,c:number,lip=0) {
    const shape = new T.BoxGeometry(1,high-low,.92+lip);
    const pos=shape.attributes.position;
    for(let i=0;i<pos.count;i++) pos.setX(i,pos.getX(i)*(width(pos.getY(i)>0?high:low)+lip));
    shape.computeVertexNormals();
    part(body,c,shape,0,(low+high)/2,0,true);
  }
  panel(.52,.66,ink,.08);
  panel(.66,1.28,gold);
  panel(1.28,1.61,ivory);
  panel(1.61,2.26,gold);
  panel(2.26,2.34,steel,.05);
  box(body,ink,0,2.37,0,1.42,.07,.74,true);
  box(body,gold,0,2.415,0,1.28,.035,.66);
  const antenna=group(body,-.44,2.43,-.18);
  box(antenna,steel,0,.05,0,.14,.14,.14,true);
  box(antenna,ink,0,.47,0,.025,.85,.025);
  box(antenna,0xe76d32,0,.91,0,.068,.12,.068,true);
  for(const s of [-1,1]) {
    box(body,ink,s*.66,1.48,.47,.045,1.58,.034).rotation.z=-s*.18;
    for(const y of [.75,1.38,2.15]) disc(body,steel,s*(width(y)/2-.11),y,.47,.024,.02);
    box(body,steel,s*.47,2.19,.48,.12,.16,.04,true);
  }
  box(body,ink,0,1.8,.49,.73,.89,.08,true);
  for(const [r,z,c] of [[.36,.56,steel],[.305,.635,ink],[.25,.69,silver],[.218,.735,0x153951],[.15,.78,0x12bfea],[.085,.82,0x89faff]]) {
    disc(body,c,0,1.88,z,r,.09);
  }
  materials.get(0x12bfea)!.emissive.setHex(0x0078ac);
  disc(body,0xffffff,-.045,1.92,.877,.035,.018);
  box(body,ink,0,2.22,.65,.81,.09,.42,true);
  box(body,steel,0,1.02,.49,.52,.59,.075,true);
  for(let i=0;i<6;i++) box(body,ink,0,.82+i*.073,.54,.4,.038,.035);
  for(let i=0;i<3;i++) box(body,ink,-.45+i*.048,1.13,.472,.023,.115,.02).rotation.z=-.36;
  function arm(s:number) {
    const shoulder=group(body,s*.77,1.68);
    const elbow=group(shoulder,0,-.61);
    const hand=group(elbow,0,-.61);
    for(const joint of [shoulder,elbow]) {
      disc(joint,ink,0,0,0,.118,.19);
      disc(joint,silver,0,0,.104,.062,.04);
      box(joint,steel,0,-.31,0,.088,.56,.1,true);
      box(joint,joint===elbow?gold:ink,0,-.36,0,.14,.27,.14,true);
    }
    box(hand,ink,0,-.05,0,.2,.17,.14,true);
    for(const sign of [-1,1]) {
      box(hand,silver,sign*.102,-.17,0,.046,.18,.087,true).rotation.z=sign*.22;
      box(hand,ink,sign*.104,-.27,0,.048,.082,.09).rotation.z=-sign*.52;
    }
    return {shoulder,elbow,hand};
  }
  const left=arm(-1), right=arm(1);
  const motion=matchMedia("(prefers-reduced-motion: reduce)");
  let frame=0, visible=false, time=0, last=0, greeting=.55;
  let paused=false, distance=0, travel=0;
  const ease=(v:number)=>T.MathUtils.smoothstep(v,0,1);
  function draw() {
    const reduced=motion.matches;

    const waveTime=time-greeting;
    const wave=reduced?1:ease(waveTime/.38)*(1-ease((waveTime-1.85)/.45));
    const swing=reduced?0:Math.sin(waveTime*11);
    const phase = travel * 1.05;
    const direction = -Math.sin(phase);
    const x = reduced ? 0 : 1.26 * Math.cos(phase);
    if (!reduced) distance += Math.abs(x - bot.position.x);
    shadow.position.x = bot.position.x = x;
    bot.rotation.y = reduced ? -.33 : 1.17 * Math.tanh(direction * 3) * (1-wave) - .25 * wave;
    wheel.rotation.x = distance / .45;
    body.rotation.z = .085*wave - .045*direction;
    antenna.rotation.z=.13+.06*wave*swing;
    left.shoulder.rotation.z=-.4-.14*wave;
    left.elbow.rotation.z=.54;
    right.shoulder.rotation.z=.38+1.16*wave;
    right.elbow.rotation.z=-.24+wave*(1.69+.35*swing);
    right.hand.rotation.z=wave*.18*swing;
    renderer.render(scene,camera);
  }
  function tick(now:number) {
    frame=0;
    const dt = last ? Math.min(.05,(now-last)/1000) : 0;
    time+=dt;
    const greetingPhase = time-greeting;
    travel += dt * (1-ease(greetingPhase/.38)+ease((greetingPhase-1.85)/.45));
    last=now;
    draw();
    schedule();
  }
  function schedule() {
    if(visible && !paused && !frame && !motion.matches) frame=requestAnimationFrame(tick);
  }
  function wave() { greeting=time; paused=false; sync(); }
  function toggle() { paused=!paused; sync(); }
  function sync() {
    cancelAnimationFrame(frame);
    frame=last=0;
    button.hidden=pause.hidden=motion.matches;
    pause.textContent=paused ? "Resume" : "Pause";
    pause.setAttribute("aria-label", pause.textContent+" Claptrap animation");
    draw();
    schedule();
  }
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()});
  const resize=new ResizeObserver(()=>{
    renderer.setSize(host.clientWidth,host.clientHeight,false);
    draw();
  });
  host.append(renderer.domElement);
  observer.observe(host);
  resize.observe(host);
  motion.addEventListener("change",sync);
  pause.addEventListener("click",toggle);
  button.addEventListener("click",wave);
  return () => {
    observer.disconnect();
    resize.disconnect();
    motion.removeEventListener("change",sync);
    wood.dispose();
    pause.removeEventListener("click",toggle);
    button.removeEventListener("click",wave);
    cancelAnimationFrame(frame);
    scene.traverse(o=>{if(o instanceof T.Mesh || o instanceof T.LineSegments) o.geometry.dispose()});
    materials.forEach(m=>m.dispose());
    edges.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
}

