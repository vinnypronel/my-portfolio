"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

const SIMULATION_PADDING = 180;

const vertexSource = `#version 300 es
in vec2 position;
out vec2 uv;
void main() { uv = position * .5 + .5; gl_Position = vec4(position, 0., 1.); }`;

const fragmentSource = `#version 300 es
precision highp float;
uniform sampler2D photo;
uniform sampler2D fluid;
uniform vec2 grid;
uniform vec2 resolution;
uniform vec4 photoFrame;
uniform vec4 simulationFrame;
uniform mat3 photoInverse;
uniform float time;
in vec2 uv;
out vec4 result;
float hash(vec2 p) {
  return fract(sin(dot(p,vec2(127.1,311.7))) * 43758.5453);
}
float noise(vec2 p) {
  vec2 cell=floor(p), f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(cell),hash(cell+vec2(1,0)),f.x),
             mix(hash(cell+vec2(0,1)),hash(cell+vec2(1)),f.x),f.y);
}
vec4 field(vec2 p) {
  vec2 cell = clamp(p * grid - .5, vec2(0.), grid - 1.);
  ivec2 base = ivec2(floor(cell));
  vec2 f = fract(cell);
  return mix(mix(texelFetch(fluid, base, 0), texelFetch(fluid, min(base + ivec2(1,0), ivec2(grid)-1), 0), f.x),
             mix(texelFetch(fluid, min(base + ivec2(0,1), ivec2(grid)-1), 0), texelFetch(fluid, min(base + ivec2(1), ivec2(grid)-1), 0), f.x), f.y);
}
void main() {
  vec2 screen = vec2(uv.x, 1. - uv.y) * resolution;
  vec2 p = (screen - simulationFrame.xy) / simulationFrame.zw;
  if (any(lessThan(p,vec2(0.))) || any(greaterThan(p,vec2(1.)))) discard;
  vec4 flow = field(p);
  float ink = flow.z;
  float mask = smoothstep(.19, .23, ink);
  vec2 grad = vec2(field(p + vec2(1./grid.x,0)).z - field(p - vec2(1./grid.x,0)).z,
                   field(p + vec2(0,1./grid.y)).z - field(p - vec2(0,1./grid.y)).z);
  // Refraction preserves the photograph; texture belongs to the fluid.
  float edge = smoothstep(.08,.2,ink) * (1. - smoothstep(.24,.4,ink));
  vec2 bend = clamp(flow.xy * .00015, vec2(-.018), vec2(.018)) * mask + grad * .025 * edge;
  vec3 projected = photoInverse * vec3(screen,1.);
  vec2 photoUV = projected.xy / projected.z;
  vec2 sampleUV = clamp(photoUV - bend * 1.8, vec2(.001), vec2(.999));
  vec2 prism = grad * .002 * edge;
  vec3 color = vec3(texture(photo, sampleUV + prism).r,
                    texture(photo, sampleUV).g,
                    texture(photo, sampleUV - prism).b);
  // Slow marbling follows the velocity and dye contours. Fine grain is
  // spatially stable, avoiding the flashing of randomized per-frame noise.
  vec2 material = p * simulationFrame.zw - flow.xy * .18;
  float cloud = noise(material * .014 + vec2(time*.08,-time*.05));
  float detail = noise(material * .045 + cloud * 3.);
  float veins = .5 + .5*sin(ink * 17. + cloud * 9. + detail * 4.);
  float grain = hash(floor(material / 1.25)) - .5;
  float phase = cloud * .8 + ink * .32 + detail * .2;
  vec3 iridescence = .5 + .5*cos(6.283185*(phase+vec3(0.,.33,.67)));
  vec3 inkColor = vec3(.065,.055,.05) + iridescence*(.055 + veins*.16)
    + vec3(grain*.065 + detail*.025);
  float fringe = edge * clamp(length(grad)*4.,0.,1.);
  vec3 edgeColor = .15 + .85*iridescence;
  vec3 interior = mix(color, inkColor, mask * .58);
  interior = mix(interior,edgeColor,fringe*.48);
  // The image keeps its rounded corners, but the simulation has a larger
  // transparent canvas so fluid can flow beyond that image boundary.
  vec2 local = (photoUV - .5) * photoFrame.zw;
  vec2 q = abs(local) - (photoFrame.zw * .5 - 6.);
  float distance = length(max(q,0.)) + min(max(q.x,q.y),0.) - 6.;
  float inside = 1. - smoothstep(-.5,.5,distance);
  float spill = mask * .58;
  vec3 exterior = mix(inkColor,edgeColor,fringe*.7);
  float alpha = inside + (1.-inside)*spill;
  vec3 finalColor = mix(exterior,interior,inside);
  result = vec4(finalColor * alpha, alpha);
}`;

/** Local incompressible fluid: mouse impulses inject dye and velocity;
 * advection and curl carry the dye after the mouse has already moved on. */
export default function PortraitFluid({ imageSrc }: { imageSrc: string }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;
    const portrait = root.parentElement;
    if (!portrait) return;
    const nextSection = portrait.closest("section")?.nextElementSibling;
    const clipToHero = () => {
      if (!(nextSection instanceof HTMLElement)) return;
      // The canvas is portaled to the body so it can spill outside the photo.
      // Keep that spill above the rising card, which otherwise paints under
      // the card's stacking context and appears on top of its content.
      const covered = Math.max(0, window.innerHeight - Math.max(0, nextSection.getBoundingClientRect().top));
      canvas.style.clipPath = `inset(0 0 ${covered}px 0)`;
    };
    clipToHero();
    const gl = canvas.getContext("webgl2", { alpha: true, antialias: false });
    if (!gl) return;
    const shaders: WebGLShader[] = [];
    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      shaders.push(shader);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
    };
    const vertex = compile(gl.VERTEX_SHADER, vertexSource);
    const fragment = compile(gl.FRAGMENT_SHADER, fragmentSource);
    const program = gl.createProgram();
    const abandon = () => { shaders.forEach(s => gl.deleteShader(s)); if (program) gl.deleteProgram(program); };
    if (!vertex || !fragment || !program) { abandon(); return; }
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { abandon(); return; }
    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,3,-1,-1,3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const photo = gl.createTexture();
    const fluid = gl.createTexture();
    for (const [unit, texture] of [[0,photo],[1,fluid]] as const) {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, unit ? gl.NEAREST : gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, unit ? gl.NEAREST : gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    }
    gl.uniform1i(gl.getUniformLocation(program, "photo"), 0);
    gl.uniform1i(gl.getUniformLocation(program, "fluid"), 1);

    // A small simulation grid keeps the effect inexpensive. The shader
    // interpolates it at the full, capped display resolution.
    const width = 144;
    const domainWidth = root.clientWidth + SIMULATION_PADDING * 2;
    const domainHeight = root.clientHeight + SIMULATION_PADDING * 2;
    const height = Math.round(width * domainHeight / domainWidth);
    const count = width * height;
    let vx = new Float32Array(count), vy = new Float32Array(count), dye = new Float32Array(count);
    let nextX = new Float32Array(count), nextY = new Float32Array(count), nextDye = new Float32Array(count);
    let pressure = new Float32Array(count), nextPressure = new Float32Array(count);
    const divergence = new Float32Array(count), curl = new Float32Array(count);
    const pixels = new Float32Array(count * 4);
    // Absorb flow in the distant simulation margin. Dye disperses before
    // reaching a numerical boundary, so it cannot form a rectangular rim.
    const absorption = new Float32Array(count);
    for (let y=0;y<height;y++) for(let x=0;x<width;x++) {
      const distance=Math.min(x,width-1-x,y,height-1-y)*domainWidth/width;
      absorption[y*width+x]=Math.max(0,1-distance/100)**2*20;
    }
    gl.activeTexture(gl.TEXTURE1);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, width, height, 0, gl.RGBA, gl.FLOAT, pixels);
    gl.uniform2f(gl.getUniformLocation(program, "grid"), width, height);

    let alive = true, loaded = false, visible = true, frameId = 0, previousTime = 0, lastInput = -Infinity;
    let pointer: { x: number; y: number } | null = null;
    const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
    const sample = (values: Float32Array, x: number, y: number) => {
      x = clamp(x, 0, width - 1.001); y = clamp(y, 0, height - 1.001);
      const ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy, i = iy * width + ix;
      return (values[i] * (1-fx) + values[i+1] * fx) * (1-fy)
        + (values[i+width] * (1-fx) + values[i+width+1] * fx) * fy;
    };
    const step = (dt: number) => {
      const velocityDecay = Math.exp(-1.5 * dt), dyeDecay = Math.exp(-1.05 * dt);
      // Semi-Lagrangian advection: existing ink moves with the velocity
      // field instead of remaining attached to a saved mouse polyline.
      for (let y=0; y<height; y++) for (let x=0; x<width; x++) {
        const i=y*width+x, px=x-vx[i]*dt, py=y-vy[i]*dt;
        nextX[i]=sample(vx,px,py)*velocityDecay;
        nextY[i]=sample(vy,px,py)*velocityDecay;
        nextDye[i]=sample(dye,px,py)*dyeDecay*Math.exp(-absorption[i]*dt);
      }
      [vx,nextX]=[nextX,vx]; [vy,nextY]=[nextY,vy]; [dye,nextDye]=[nextDye,dye];
      for (let y=1;y<height-1;y++) for (let x=1;x<width-1;x++) {
        const i=y*width+x;
        curl[i]=.5*(vy[i+1]-vy[i-1]-vx[i+width]+vx[i-width]);
      }
      // Restore small eddies lost to numerical diffusion.
      for (let y=2;y<height-2;y++) for (let x=2;x<width-2;x++) {
        const i=y*width+x;
        let nx=Math.abs(curl[i+1])-Math.abs(curl[i-1]);
        let ny=Math.abs(curl[i+width])-Math.abs(curl[i-width]);
        const length=Math.hypot(nx,ny)+.0001; nx/=length; ny/=length;
        vx[i]=clamp(vx[i]+ny*curl[i]*dt*14,-180,180);
        vy[i]=clamp(vy[i]-nx*curl[i]*dt*14,-180,180);
      }
      pressure.fill(0); nextPressure.fill(0);
      for (let y=1;y<height-1;y++) for (let x=1;x<width-1;x++) {
        const i=y*width+x;
        divergence[i]=.5*(vx[i+1]-vx[i-1]+vy[i+width]-vy[i-width]);
      }
      for (let pass=0;pass<14;pass++) {
        for (let y=1;y<height-1;y++) for (let x=1;x<width-1;x++) {
          const i=y*width+x;
          nextPressure[i]=(pressure[i-1]+pressure[i+1]+pressure[i-width]+pressure[i+width]-divergence[i])*.25;
        }
        [pressure,nextPressure]=[nextPressure,pressure];
      }
      for (let y=1;y<height-1;y++) for (let x=1;x<width-1;x++) {
        const i=y*width+x;
        vx[i]-=.5*(pressure[i+1]-pressure[i-1]);
        vy[i]-=.5*(pressure[i+width]-pressure[i-width]);
      }
    };
    const render = () => {
      clipToHero();
      const rect=root.getBoundingClientRect();
      // Invert the surface's projective transform, not its axis-aligned
      // bounding box, so the canvas photo follows every corner of the tilt.
      const surface=portrait.querySelector<HTMLElement>("[data-portrait-surface]");
      const transform=surface ? getComputedStyle(surface).transform : "none";
      const m=new DOMMatrix(transform === "none" ? undefined : transform);
      const w=rect.width,h=rect.height,ox=rect.left+w/2,oy=rect.top+h/2;
      const g=m.m14*w,j=m.m24*h,k=m.m44-(g+j)/2;
      const a=m.m11*w+ox*g,b=m.m21*h+ox*j,c=m.m41-(m.m11*w+m.m21*h)/2+ox*k;
      const d=m.m12*w+oy*g,e=m.m22*h+oy*j,f=m.m42-(m.m12*w+m.m22*h)/2+oy*k;
      const det=a*(e*k-f*j)-b*(d*k-f*g)+c*(d*j-e*g);
      gl.uniformMatrix3fv(gl.getUniformLocation(program,"photoInverse"),false,new Float32Array([
        (e*k-f*j)/det,(f*g-d*k)/det,(d*j-e*g)/det,
        (c*j-b*k)/det,(a*k-c*g)/det,(b*g-a*j)/det,
        (b*f-c*e)/det,(c*d-a*f)/det,(a*e-b*d)/det,
      ]));
      gl.uniform1f(gl.getUniformLocation(program,"time"),performance.now()/1000);
      gl.uniform2f(gl.getUniformLocation(program,"resolution"),window.innerWidth,window.innerHeight);
      gl.uniform4f(gl.getUniformLocation(program,"photoFrame"),rect.left,rect.top,rect.width,rect.height);
      gl.uniform4f(gl.getUniformLocation(program,"simulationFrame"),rect.left-SIMULATION_PADDING,rect.top-SIMULATION_PADDING,rect.width+SIMULATION_PADDING*2,rect.height+SIMULATION_PADDING*2);
      for (let i=0;i<count;i++) {pixels[i*4]=vx[i];pixels[i*4+1]=vy[i];pixels[i*4+2]=dye[i];}
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D,fluid);
      gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,width,height,gl.RGBA,gl.FLOAT,pixels);
      gl.viewport(0,0,canvas.width,canvas.height);
      gl.clearColor(0,0,0,0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES,0,3);
    };
    const tick = (now: number) => {
      frameId=0;
      if (!alive || !visible || !loaded || document.hidden) return;
      const dt=previousTime ? Math.min((now-previousTime)/1000,.033) : 1/60;
      previousTime=now;
      step(dt);
      if (now-lastInput>5000) {
        vx.fill(0);vy.fill(0);dye.fill(0);canvas.style.opacity="0";previousTime=0;return;
      }
      render();
      frameId=requestAnimationFrame(tick);
    };
    const wake = () => {if (!frameId && visible && loaded && !document.hidden) {canvas.style.opacity="1";frameId=requestAnimationFrame(tick);}};
    const splat = (x: number,y: number,dx: number,dy: number) => {
      const speed=Math.hypot(dx,dy);
      const radius=3.2+Math.min(speed*.6,3.5);
      const reach=Math.ceil(radius*2.4);
      for (let cy=Math.max(1,Math.floor(y-reach));cy<Math.min(height-1,y+reach);cy++) {
        for (let cx=Math.max(1,Math.floor(x-reach));cx<Math.min(width-1,x+reach);cx++) {
          const ox=cx-x,oy=cy-y,i=cy*width+cx;
          const weight=Math.exp(-(ox*ox+oy*oy)/(radius*radius));
          dye[i]=Math.min(1.4,dye[i]+weight*.85);
          vx[i]+=weight*clamp(dx*20,-100,100);
          vy[i]+=weight*clamp(dy*20,-100,100);
        }
      }
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType!=="mouse" || !loaded) return;
      const rect=root.getBoundingClientRect();
      const x=(event.clientX-rect.left+SIMULATION_PADDING)/(rect.width+SIMULATION_PADDING*2)*width;
      const y=(event.clientY-rect.top+SIMULATION_PADDING)/(rect.height+SIMULATION_PADDING*2)*height;
      if (pointer) {
        const dx=x-pointer.x,dy=y-pointer.y;
        const steps=Math.min(24,Math.max(1,Math.ceil(Math.hypot(dx,dy)/2)));
        if (Math.hypot(dx,dy)>.05) {
          for(let i=1;i<=steps;i++) splat(pointer.x+dx*i/steps,pointer.y+dy*i/steps,dx/steps,dy/steps);
          lastInput=performance.now();wake();
        }
      }
      pointer={x,y};
    };
    const leave = () => {pointer=null;};
    const resize = () => {
      clipToHero();
      const dpr=Math.min(window.devicePixelRatio,1.5);
      canvas.width=Math.round(window.innerWidth*dpr);canvas.height=Math.round(window.innerHeight*dpr);
      if(loaded)render();
    };
    const reset = () => {cancelAnimationFrame(frameId);frameId=0;previousTime=0;pointer=null;vx.fill(0);vy.fill(0);dye.fill(0);canvas.style.opacity="0";};
    const visibilityChange = () => {if(document.hidden)reset();else if(loaded)render();};
    const lost = (event: Event) => {event.preventDefault();reset();canvas.style.opacity="0";};
    const resizeObserver=new ResizeObserver(resize);resizeObserver.observe(root);
    const observer=new IntersectionObserver(entries=>{visible=entries.some(e=>e.isIntersecting);if(!visible)reset();else if(loaded)render();});
    observer.observe(root);
    portrait.addEventListener("pointermove",move,{passive:true});
    portrait.addEventListener("pointerleave",leave);
    window.addEventListener("resize",resize);
    const scroll = () => { clipToHero(); reset(); };
    window.addEventListener("scroll",scroll,{passive:true});
    document.addEventListener("visibilitychange",visibilityChange);
    canvas.addEventListener("webglcontextlost",lost);
    const image=new Image();image.crossOrigin="anonymous";
    image.onload=()=>{
      if(!alive)return;
      gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,photo);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);
      loaded=true;resize();
    };
    image.src=imageSrc;
    return () => {
      alive=false;reset();image.onload=null;
      resizeObserver.disconnect();observer.disconnect();
      portrait.removeEventListener("pointermove",move);portrait.removeEventListener("pointerleave",leave);
      window.removeEventListener("resize",resize);window.removeEventListener("scroll",scroll);
      document.removeEventListener("visibilitychange",visibilityChange);canvas.removeEventListener("webglcontextlost",lost);
      gl.deleteTexture(photo);gl.deleteTexture(fluid);gl.deleteBuffer(buffer);abandon();
    };
  }, [imageSrc]);

  return <>
    <div ref={rootRef} className="pointer-events-none absolute inset-0" aria-hidden="true" />
    {createPortal(<canvas ref={canvasRef} aria-hidden="true" data-portrait-fluid
      className="pointer-events-none fixed inset-0 z-30 h-full w-full"
      style={{ opacity: 0 }} />, document.body)}
  </>;
}
