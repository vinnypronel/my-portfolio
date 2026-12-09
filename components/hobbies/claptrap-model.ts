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

  const ink = 0x222632, steel = 0x596272, silver = 0xb0b9bb, gold = 0xefae23;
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
  ctx.fillStyle = "#98613c";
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
  // Splits, chipped edges and exposed pale grain catch the light.
  let timberSeed = 71;
  const noise = () => (timberSeed = timberSeed * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < 760; i++) {
    const x = noise()*768;
    const y = i%3 ? noise()*128 : (noise()<.5 ? 2 : 126)+(noise()-.5)*12;
    const w = 2+noise()**4*69;
    const h = 1+noise()*7;
    ctx.fillStyle = i%2 ? "#39251dc4" : "#5b34277a";
    ctx.beginPath();
    ctx.moveTo(x,y); ctx.lineTo(x+w*.35,y-h); ctx.lineTo(x+w,y-2);
    ctx.lineTo(x+w*.29,y+1); ctx.fill();
    ctx.fillStyle="#ffd09599";
    ctx.fillRect(x+w*.2,y+1,w*.42,2);
  }
  for (const [x,y] of [[205,41],[517,88],[681,27]]) {
    for(let i=4;i>0;i--) {
      ctx.beginPath();
      ctx.ellipse(x,y,i*6,i*3,-.09,0,Math.PI*2);
      ctx.strokeStyle="#40291eb5"; ctx.lineWidth=2; ctx.stroke();
      if(i===1) { ctx.fillStyle="#34251c"; ctx.fill(); }
    }
  }
  const wood = new T.CanvasTexture(grain);
  wood.colorSpace = T.SRGBColorSpace;
  box(scene,0xfff7ed,0,-.13,0,5.98,.26,1.55,true).material.map = wood;
  box(scene,0x754323,0,-.28,0,5.85,.05,1.48);
  for (const side of [-1,1]) {
    box(scene,ink,side*2.33,-.39,-.12,.16,.23,.75,true);
    box(scene,0x483c35,side*2.33,-.135,0,.24,.306,1.59,true);
    box(scene,steel,side*2.33,-.135,.801,.18,.252,.024,true);
    disc(scene,ink,side*2.33,-.13,.822,.059,.024);
    disc(scene,0xa98b60,side*2.33,-.13,.841,.043,.022);
    box(scene,ink,side*2.33,-.13,.855,.062,.011,.007).rotation.z=side*.55;
  }
  const shadow = group(scene,0,.004);
  for (let i=1;i<=8;i++) {
    const patch = part(shadow,0x311806,new T.CircleGeometry(i*.135,36),0,0,0);
    patch.rotation.x=-Math.PI/2;
    patch.scale.y=.55;
    Object.assign(patch.material,{transparent:true,opacity:.11,depthWrite:false});
  }
  const black = 0x15171c, graphite = 0x34343c, brass = 0x996733;
  const bot = group(scene,0,.39);
  const wheel = group(bot);
  const body = group(bot);
  disc(wheel,black,0,0,0,.371,.53,true);
  for (const s of [-1,1]) {
    for (let i=0;i<16;i++) {
      const a=i*Math.PI/8;
      const lug=box(wheel,0x292b31,s*.126,.37*Math.cos(a),.37*Math.sin(a),.272,.034,.117);
      lug.rotation.set(a,s*.32,0);
    }
    disc(wheel,graphite,s*.268,0,0,.288,.032,true);
    disc(wheel,steel,s*.29,0,0,.2,.025,true);
    box(body,black,s*.325,.25,0,.075,.57,.19,true);
    disc(body,brass,s*.33,0,0,.105,.105,true);
  }

  // Map both face plates into one painted sheet so the stripe and wear
  // continue across the seams. Keep the paint chips stable between mounts.
  const sheet=document.createElement("canvas");
  sheet.width=640; sheet.height=896;
  const paint=sheet.getContext("2d")!;
  const wash=paint.createLinearGradient(0,0,0,896);
  wash.addColorStop(0,"#ffbe39");
  wash.addColorStop(.5,"#e9a023");
  wash.addColorStop(1,"#624937");
  paint.fillStyle=wash; paint.fillRect(0,0,640,896);
  paint.fillStyle="#fff5ed"; paint.fillRect(0,215,640,170);
  let seed=53;
  const rand=()=> (seed=seed*16807%2147483647)/2147483647;
  for(let i=0;i<12000;i++){
    const y=rand()*896;
    const edge=8+y*.14;
    const x=i%3 ? rand()*640 : (rand()<.5 ? edge : 640-edge)+(rand()-.5)*28;
    const size=.6+rand()**5*8;
    paint.fillStyle=["#392b2685","#74412166","#fff0b993","#20242eaa"][i%4];
    paint.fillRect(x,y,size,size*(.25+rand()));
    if(i%67===0){
      paint.strokeStyle="#3a2c2b88";
      paint.beginPath(); paint.moveTo(x,y); paint.lineTo(x+rand()*12,y-6-rand()*36); paint.stroke();
    }
  }
  const enamel=new T.CanvasTexture(sheet);
  enamel.colorSpace=T.SRGBColorSpace;
  const painted=0xfffaf5;
  function plate(points:number[][], z:number, depth:number, color:number, bevel=.012) {
    const shape=new T.Shape(points.map(([x,y])=>new T.Vector2(x,y)));
    const geo=new T.ExtrudeGeometry(shape,{depth,bevelSegments:1,bevelSize:bevel,bevelThickness:bevel});
    const mesh=part(body,color,geo,0,0,z,true);
    if(color===painted){
      const {position,uv}=geo.attributes;
      for(let i=0;i<position.count;i++) uv.setXY(i,(position.getX(i)+.82)/1.64,(position.getY(i)-.16)/2.32);
      mesh.material.map=enamel;
    }
  }
  function cable(parent:T.Object3D,c:number,r:number,points:number[][]) {
    const curve=new T.CatmullRomCurve3(points.map(([x,y,z])=>new T.Vector3(x,y,z)));
    part(parent,c,new T.TubeGeometry(curve,18,r,7,false),0,0,0);
  }
  // Use the same paint and stripe height as the nose, then weather each
  // side independently around the shoulder bearing, vent and fasteners.
  const sideMaps: T.CanvasTexture[] = [];
  function sidePanel(flank: T.Group, side: number) {
    const panel = document.createElement("canvas");
    panel.width = 280; panel.height = 768;
    const brush = panel.getContext("2d")!;
    brush.drawImage(sheet, side < 0 ? 96 : 264, 36, 280, 768, 0, 0, 280, 768);
    function smudge(x:number, y:number, radius:number) {
      const stain = brush.createRadialGradient(x,y,0,x,y,radius);
      stain.addColorStop(0,"#37241de0");
      stain.addColorStop(.45,"#65402465");
      stain.addColorStop(1,"#65402400");
      brush.fillStyle=stain;
      brush.fillRect(x-radius,y-radius,radius*2,radius*2);
    }
    smudge(140,177,87);
    for(let i=0;i<32;i++) {
      smudge(rand()<.5 ? 0 : 280,rand()*768,12+rand()*32);
      smudge(38+rand()*204,rand()<.5 ? 468 : 662,18+rand()*30);
    }
    for(const y of [26,363,731]) for(const x of [25,255]) {
      smudge(x,y,24);
      const streak=brush.createLinearGradient(0,y,0,y+76);
      streak.addColorStop(0,"#78432799"); streak.addColorStop(1,"#78432700");
      brush.fillStyle=streak;
      brush.fillRect(x-4,y,8,76);
      disc(flank,black,side*.058,1-y/384,(x/280-.5)*.73,.026,.022,true);
      disc(flank,silver,side*.073,1-y/384,(x/280-.5)*.73,.014,.012,true);
    }
    for(let i=0;i<490;i++) {
      const x=i%3 ? (rand()<.5 ? 4 : 276)+(rand()-.5)*22 : rand()*280;
      const y=rand()*768, size=2+rand()**3*12;
      brush.fillStyle="#43382edd";
      brush.beginPath(); brush.moveTo(x,y); brush.lineTo(x+size,y-size*.35);
      brush.lineTo(x+size*.4,y+size*.58); brush.lineTo(x-2,y+size*.4); brush.fill();
      brush.fillStyle="#ffe9b590"; brush.fillRect(x,y+size*.58,size*.46,1.6);
    }
    const map=new T.CanvasTexture(panel);
    map.colorSpace=T.SRGBColorSpace;
    sideMaps.push(map);
    const shell=box(flank,side<0 ? 0xfffaf3 : 0xfffaf4,side*.025,0,0,.055,2,.73,true);
    shell.material.map=map;
    shell.material.roughness=.82;
  }
  // Cut the wheel well out of the lower chassis.
  plate([[-.83,2.47],[.83,2.47],[.51,.16],[.39,.16],[.36,.41],[-.36,.41],[-.39,.16],[-.51,.16]],-.43,.87,graphite,.025);
  for(const s of [-1,1]){
    const mirror=(points:number[][])=>points.map(([x,y])=>[s*x,y]);
    plate(mirror([[.43,2.45],[.793,2.45],[.585,1.01],[.36,1.04],[.22,1.17],[.26,1.82]]),.46,.06,painted);
    plate(mirror([[.58,.97],[.37,1],[.4,.49],[.51,.47]]),.46,.045,painted);
    const flank=group(body,s*.69,1.39);
    flank.rotation.z=-s*.137;
    sidePanel(flank,s);
    box(flank,ink,s*.068,-.47,0,.035,.54,.54,true);
    for(let i=0;i<5;i++)box(flank,steel,s*.09,-.65+i*.09,0,.02,.028,.43);
    box(body,graphite,s*.89,2.54,-.14,.105,.44,.15,true).rotation.z=-s*.79;
    for(const [x,y] of [[.734,2.37],[.497,2.36],[.54,1.1],[.485,.56]]){
      disc(body,black,s*x,y,.54,.025,.012);
      disc(body,silver,s*x,y,.55,.013,.012);
    }
  }
  box(body,ink,0,2.49,0,1.48,.047,.75,true);
  const antenna=group(body,-.12,2.5,-.08);
  cable(antenna,black,.026,[[0,0,0],[.025,.35,0],[.13,.68,0],[.31,.9,0]]);
  box(antenna,steel,.33,.92,0,.053,.155,.055,true).rotation.z=-.76;

  // Recessed shield, concentric metal bezel and luminous convex lens.
  plate([[-.405,2.46],[.405,2.46],[.269,1.91],[.14,1.78],[-.14,1.78],[-.269,1.91]],.45,.065,0x101b24);
  for(const [r,z,c] of [[.26,.54,black],[.218,.595,steel],[.202,.63,0x003749],[.183,.655,0x048fa5]])
    disc(body,c,0,2.105,z,r,.068);
  const lens=part(body,0x00cfea,new T.SphereGeometry(.166,40,24),0,2.105,.699);
  lens.scale.z=.56;
  lens.material.emissive.setHex(0x0085a5);
  lens.material.roughness=.24;
  cable(body,0x6efaff,.01,[[.11,2.25,.708],[.19,2.226,.705],[.246,2.16,.697]]);
  plate([[-.225,1.77],[0,1.72],[.225,1.77],[.16,1.24],[-.16,1.24]],.47,.062,brass);
  box(body,black,0,1.468,.565,.305,.354,.078,true);
  for(let i=0;i<5;i++)box(body,steel,0,1.36+i*.052,.615,.22,.023,.032,true);
  plate([[-.29,1.16],[.29,1.16],[.39,.92],[.4,.5],[-.4,.5],[-.39,.92]],.48,.11,graphite);
  plate([[-.223,1.08],[.223,1.08],[.283,.92],[-.283,.92]],.61,.026,0x703b31);
  box(body,silver,0,1,.659,.25,.012,.01);
  box(body,black,0,.715,.618,.68,.223,.08,true);
  box(body,0x225569,0,.715,.667,.55,.125,.027,true);
  for(let i=0;i<9;i++)box(body,0x4492a1,-.23+i*.058,.708,.684,.016,.058,.009);
  box(body,black,0,.468,.58,.81,.085,.17,true);

  function arm(s:number) {
    const shoulder=group(body,s*.82,1.94);
    const elbow=group(shoulder,0,-.91);
    const hand=group(elbow,0,-.61);
    for(const joint of [shoulder,elbow,hand]){
      disc(joint,black,0,0,0,.088,.14);
      disc(joint,steel,0,0,.079,.055,.024);
      disc(joint,brass,0,0,.098,.026,.015);
    }
    function rod(g:T.Group,c:number,y:number,r:number,h:number){
      part(g,c,new T.CylinderGeometry(r,r,h,12),0,y,0);
    }
    rod(shoulder,graphite,-.46,.068,.86);
    for(const y of [-.14,-.4,-.68,-.8]) rod(shoulder,black,y,.077,.034);
    rod(shoulder,steel,-.57,.069,.14);
    rod(elbow,ink,-.31,.041,.54);
    for(const k of [-1,1]){
      cable(elbow,k===s?0xad372b:black,.016,[[0,-.06,.01],[k*.064,-.14,.018],
        [k*.105,-.34,.03],[k*.064,-.42,.035],[0,-.55,0]]);
    }
    rod(hand,graphite,-.09,.075,.16);
    box(hand,ink,0,-.21,0,.18,.15,.14,true);
    for(const k of [-1,1]){
      const claw=group(hand,k*.069,-.258);
      claw.rotation.z=-k*.19;
      box(claw,graphite,0,-.125,0,.047,.265,.095,true);
      box(claw,gold,0,-.12,.052,.017,.223,.012);
    }
    return {shoulder,elbow,hand};
  }
  const left=arm(-1), right=arm(1);
  for (const metal of [steel, graphite, brass, silver, ink]) {
    materials.get(metal)!.roughness=.34;
    materials.get(metal)!.metalness=.22;
  }
  const rim = new T.DirectionalLight(0xc5e4ff, 1.65);
  rim.position.set(3, 4, -2);
  scene.add(rim);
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
    bot.rotation.y = reduced ? .23 : 1.08 * Math.tanh(direction * 3) * (1-wave) + .23 * wave;
    wheel.rotation.x = distance / .39;
    body.rotation.z = -.068*wave - .045*direction;
    antenna.rotation.z=.04*wave*swing;
    left.shoulder.rotation.z=-.48-.52*wave;
    left.elbow.rotation.z=.72+.79*wave;
    left.hand.rotation.z=.12+.36*wave;
    right.shoulder.rotation.z=.48+1.06*wave;
    right.elbow.rotation.z=-.78+wave*(2.34+.29*swing);
    right.hand.rotation.z=wave*(-.43+.24*swing);
    renderer.render(scene,camera);
  }
  function tick(now:number) {
    frame=0;
    const dt = last ? Math.min(.05,(now-last)/1000) : 0;
    time+=dt;
    travel += dt;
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
    sideMaps.forEach(map => map.dispose());
    enamel.dispose();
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

