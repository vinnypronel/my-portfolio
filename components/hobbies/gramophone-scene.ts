import { deckControls } from "./deck-controls";
import {
  ACESFilmicToneMapping,
  Box3,
  CanvasTexture,
  CircleGeometry,
  DataTexture,
  DirectionalLight,
  Mesh,
  MeshBasicMaterial,
  MeshLambertMaterial,
  Object3D,
  OrthographicCamera,
  PMREMGenerator,
  PointLight,
  PropertyBinding,
  Quaternion,
  Scene,
  SRGBColorSpace,
  TextureLoader,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { vinylCanvas } from "./vinyl-texture";
import { createTabbyModel, setTabbyStandingBlend } from "./cat-model";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import type { Material, MeshStandardMaterial, Texture } from "three";

export type GramophoneState = {
  art: string | undefined;
  /** False while the record is still flying in from (or back to) its sleeve. */
  showRecord: boolean;
  spinning: boolean;
  onLift?: (up: boolean) => void;
  needle: number | null;
  reducedMotion: boolean;
};

function disposeModel(model: Object3D) {
  const materials = new Set<Material>();
  const textures = new Set<Texture>();
  model.traverse((part) => {
    if (!(part instanceof Mesh)) return;
    part.geometry.dispose();
    for (const material of Array.isArray(part.material) ? part.material : [part.material]) {
      materials.add(material);
      for (const value of Object.values(material)) {
        if ((value as Texture | null)?.isTexture) textures.add(value as Texture);
      }
    }
  });
  for (const texture of textures) texture.dispose();
  for (const material of materials) material.dispose();
}

/* Proportions of the CSS sleeve records: label is 32% of the diameter, with a
   0.3rem cream ring around it. */
const RECORD_RADIUS = 1.02;
const LABEL_RADIUS = RECORD_RADIUS * 0.32;
const LABEL_RING = 0.355;

export type RecordPose = { left: number; top: number; width: number; height: number; angle: number };

/* Two soft highlight wedges, like the conic sheen on a real record. */
function drawSheen() {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const c = size / 2;
  const gradient = ctx.createConicGradient(Math.PI / 6, c, c);
  gradient.addColorStop(0, "rgb(255 255 255 / 0)");
  gradient.addColorStop(0.15, "rgb(255 255 255 / 0.09)");
  gradient.addColorStop(0.26, "rgb(255 255 255 / 0)");
  gradient.addColorStop(0.52, "rgb(255 255 255 / 0)");
  gradient.addColorStop(0.66, "rgb(255 255 255 / 0.12)");
  gradient.addColorStop(0.76, "rgb(255 255 255 / 0)");
  gradient.addColorStop(1, "rgb(255 255 255 / 0)");
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(c, c, c, 0, Math.PI * 2);
  ctx.arc(c, c, c * (LABEL_RING + 0.01), 0, Math.PI * 2, true);
  ctx.fill();
  return canvas;
}

export async function createGramophone(
  host: HTMLDivElement,
  signal: AbortSignal,
  onContextLost: () => void,
) {
  const renderer = new WebGLRenderer({ alpha: true, antialias: true });
  let model: Object3D;
  try {
    const response = await fetch("/hobbies/gramophone.glb", { signal });
    if (!response.ok) throw new Error(`Gramophone asset returned ${response.status}`);
    model = (await new GLTFLoader().parseAsync(await response.arrayBuffer(), "")).scene;
  } catch (error) {
    renderer.dispose();
    throw error;
  }

  const record = model.getObjectByName(PropertyBinding.sanitizeNodeName("Record Pivot"));
  const tonearm = model.getObjectByName(PropertyBinding.sanitizeNodeName("Tonearm Pivot"));
  const catRoot = model.getObjectByName(PropertyBinding.sanitizeNodeName("Tabby Cat"));
  if (!record || !tonearm || !catRoot || signal.aborted) {
    disposeModel(model);
    renderer.dispose();
    throw new Error("Gramophone scene unavailable");
  }

  // Keep the scene's authored cat placement, but replace its cube-built figure
  // with a smooth body and independently articulated legs and tail.
  catRoot.traverse((part) => {
    if (part !== catRoot && part instanceof Mesh) part.visible = false;
  });
  const catRig = createTabbyModel();
  // Keep the larger cat beside the deck, but use a real seated rest pose.
  catRig.model.scale.setScalar(1.52);
  setTabbyStandingBlend(catRig.model, 0);
  catRoot.add(catRig.model);
  const catReachLeg = catRig.legs.find((leg) => leg.name === "Tabby Front Left Leg");

  const scene = new Scene();
  scene.add(model);
  const room = new RoomEnvironment();
  const pmrem = new PMREMGenerator(renderer);
  const environment = pmrem.fromScene(room, 0.09);
  room.dispose();
  pmrem.dispose();
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.9;

  const key = new DirectionalLight(0xfff2e6, 2.4);
  key.position.set(-3, 6, 5);
  const edge = new DirectionalLight(0xbcd7ff, 1.8);
  edge.position.set(2, 4, -4);
  scene.add(key, edge);

  // Match the camera and framing used for the Blender fallback render.
  const halfWidth = 5.3;
  const halfHeight = halfWidth * 5 / 6;
  const camera = new OrthographicCamera(-halfWidth, halfWidth, halfHeight, -halfHeight, 0.1, 35);
  let viewHalfWidth = halfWidth;
  let viewHalfHeight = halfHeight;
  camera.position.set(-7, 7, 12);
  camera.lookAt(0.85, 0.75, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.9;
  renderer.domElement.setAttribute("aria-hidden", "true");
  host.appendChild(renderer.domElement);

  // The exported vinyl is glossy, so the key and blue rim lights glance off it
  // at this camera angle and it reads grey. Give it a matte edge and lay a
  // drawn groove surface on top that matches the records in the sleeves.
  record.traverse((part) => {
    if (!(part instanceof Mesh) || Array.isArray(part.material)) return;
    const name = `${part.material.name} ${part.userData.name ?? ""}`;
    if (/Pressed grooves/.test(name)) {
      part.visible = false;
      return;
    }
    if (!/Vinyl/.test(name)) return;
    const edge = new MeshLambertMaterial({ color: 0x0c0c0c, side: part.material.side });
    part.material.dispose();
    part.material = edge;
  });

  const grooveTexture = new CanvasTexture(vinylCanvas());
  grooveTexture.colorSpace = SRGBColorSpace;
  grooveTexture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const grooveMaterial = new MeshBasicMaterial({ map: grooveTexture, toneMapped: false });
  const grooveSurface = new Mesh(new CircleGeometry(RECORD_RADIUS, 128), grooveMaterial);
  grooveSurface.position.y = 0.037;
  grooveSurface.rotation.x = -Math.PI / 2;
  record.add(grooveSurface);

  // Light sheen that stays put while the record turns underneath it.
  const sheenTexture = new CanvasTexture(drawSheen());
  const sheenMaterial = new MeshBasicMaterial({
    map: sheenTexture,
    transparent: true,
    depthWrite: false,
    toneMapped: false,
  });
  const sheen = new Mesh(new CircleGeometry(RECORD_RADIUS, 128), sheenMaterial);
  sheen.position.y = 0.039;
  sheen.rotation.x = -Math.PI / 2;
  const sheenPivot = new Object3D();
  sheenPivot.add(sheen);
  record.add(sheenPivot);

  const printedLabel = record.children.filter(
    (part) => /^Petrol teal paper label$|^Printed label/.test(part.userData.name ?? ""),
  );
  const placeholderMap = new DataTexture(new Uint8Array([10, 10, 10, 255]), 1, 1);
  placeholderMap.needsUpdate = true;
  const labelMaterial = new MeshBasicMaterial({ map: placeholderMap, toneMapped: false });
  const label = new Mesh(new CircleGeometry(LABEL_RADIUS, 64), labelMaterial);
  label.position.y = 0.042;
  label.rotation.x = -Math.PI / 2;
  label.visible = false;
  record.add(label);

  // Build every record shader now, so the first frame after a record lands
  // does not stall while the GPU compiles them.
  label.visible = true;
  renderer.compile(scene, camera);
  label.visible = false;
  record.visible = false;

  // The horn hangs from a pivot at the foot of its stem so it can sway on its
  // own without moving the platter, which the flying record lands on.
  model.updateWorldMatrix(true, true);
  const hornParts = [
    "Horn mount",
    "Horn mounting collar",
    "Horn stem",
    "Horn ferrule",
    "Scalloped satin-black horn",
    "Rolled scalloped bell lip",
  ]
    .map((name) => model.getObjectByName(PropertyBinding.sanitizeNodeName(name)))
    .filter((part): part is Object3D => Boolean(part));
  const hornBox = new Box3();
  for (const part of hornParts) hornBox.expandByObject(part);
  const hornCenter = hornBox.getCenter(new Vector3());
  const hornPivot = new Object3D();
  hornPivot.position.set(hornCenter.x, hornBox.min.y, hornCenter.z);
  model.add(hornPivot);
  hornPivot.updateWorldMatrix(true, false);
  for (const part of hornParts) hornPivot.attach(part);

  // Pointer-driven shine: a light follows the cursor across the horn, and the
  // horn's own finish tightens where the light is strong.
  const hornMaterials: { material: MeshStandardMaterial; roughness: number }[] = [];
  for (const part of hornParts) {
    part.traverse((child) => {
      if (!(child instanceof Mesh)) return;
      for (const material of Array.isArray(child.material) ? child.material : [child.material]) {
        const standard = material as MeshStandardMaterial;
        if (typeof standard.roughness === "number" && /Horn \|/.test(standard.name)) {
          hornMaterials.push({ material: standard, roughness: standard.roughness });
        }
      }
    });
  }
  const shine = new PointLight(0xfff4e2, 0, 9, 1.4);
  scene.add(shine);
  camera.updateMatrixWorld();
  const hornNdc = hornBox.getCenter(new Vector3()).project(camera);
  let hornRadius = 0.3;
  for (const x of [hornBox.min.x, hornBox.max.x]) {
    for (const y of [hornBox.min.y, hornBox.max.y]) {
      for (const z of [hornBox.min.z, hornBox.max.z]) {
        const corner = new Vector3(x, y, z).project(camera);
        hornRadius = Math.max(hornRadius, Math.hypot(corner.x - hornNdc.x, corner.y - hornNdc.y));
      }
    }
  }
  hornRadius *= 0.62;
  const pointer = new Vector2(2, 2);
  const eyePoint = new Vector3();
  let eyeTargetX = 0, eyeTargetY = 0;
  let eyeX = 0, eyeY = 0;
  let shineTarget = 0;
  let shineLevel = 0;
  const onPointerMove = (event: PointerEvent) => {
    const box = host.getBoundingClientRect();
    pointer.set(
      ((event.clientX - box.left) / box.width) * 2 - 1,
      -(((event.clientY - box.top) / box.height) * 2 - 1),
    );
    catRig.head.getWorldPosition(eyePoint).project(camera);
    const faceX = box.left + (eyePoint.x + 1) * box.width / 2;
    const faceY = box.top + (1 - eyePoint.y) * box.height / 2;
    eyeTargetX = Math.max(-1, Math.min(1, (event.clientX - faceX) / (window.innerWidth * .42)));
    eyeTargetY = Math.max(-1, Math.min(1, (faceY - event.clientY) / (window.innerHeight * .42)));
    if (reduced) { eyeX = eyeTargetX; eyeY = eyeTargetY; if (inView) draw(); }
    const distance = Math.hypot(pointer.x - hornNdc.x, pointer.y - hornNdc.y);
    const closeness = Math.max(0, 1 - distance / hornRadius);
    shineTarget = closeness * closeness * (3 - 2 * closeness);
    if (shineTarget > 0) {
      shine.position.set(pointer.x, pointer.y, hornNdc.z).unproject(camera);
      shine.position.addScaledVector(camera.getWorldDirection(new Vector3()), -2.2);
    }
  };
  const onPointerLeave = () => {
    shineTarget = 0;
    eyeTargetX = eyeTargetY = 0;
    if (reduced) { eyeX = eyeY = 0; if (inView) draw(); }
  };
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  document.addEventListener("pointerleave", onPointerLeave);

  const textureLoader = new TextureLoader();
  let labelTexture: Texture | null = null;
  let art: string | undefined;
  let disposed = false;
  let contextLost = false;
  let inView = false;
  let frame = 0;
  let lastTime = 0;
  let idleTime = 0;
  let spinning = false;
  let justLanded = false;
  let reduced = false;
  const parked = 0.94;
  const armOrigin = tonearm.rotation.y;
  const recordOrigin = record.rotation.y;
  let armTarget = parked;
  let armPosition = parked;
  tonearm.rotation.y = armOrigin + parked;
  let catActionTime = Infinity;
  let catArmStart = parked;
  let catReach = 0;
  const reachLegRest = catReachLeg?.quaternion.clone();
  const reachLegBase = new Vector3(0, -0.56, 0.065);
  const pawTarget = new Vector3();
  const pawDirection = new Vector3();
  const pawRotation = new Quaternion();
  const headRest = catRig.head.rotation.clone();
  const tailRest = catRig.tail.rotation.clone();
  const smooth = (value: number) => {
    const t = Math.max(0, Math.min(1, value));
    return t * t * (3 - 2 * t);
  };
  const poseCat = () => {
    // Reach toward the tonearm with the nearer foreleg as it lowers.
    if (catReachLeg && reachLegRest) {
      pawTarget.set(0.12, 0.065, -0.06);
      tonearm.localToWorld(pawTarget);
      catRig.body.worldToLocal(pawTarget);
      pawDirection.copy(pawTarget).sub(catReachLeg.position);
      const reach = pawDirection.length();
      pawRotation.setFromUnitVectors(reachLegBase.clone().normalize(), pawDirection.normalize());
      catReachLeg.quaternion.copy(reachLegRest).slerp(pawRotation, catReach);
      catReachLeg.scale.y = 1 + (reach / reachLegBase.length() - 1) * catReach;
    }
    catRig.head.rotation.y = headRest.y - catReach * 0.55;
    catRig.head.rotation.z = headRest.z + catReach * 0.10;
    for (const pupil of catRig.eyes) {
      pupil.position.x = (pupil.name.includes("Left") ? -1 : 1) * .155 + eyeX * .024;
      pupil.position.y = .014 + eyeY * .012;
    }
    catRig.tail.rotation.y = tailRest.y + (reduced ? 0 : Math.sin(idleTime * 0.65) * 0.06);
  };

  let onLift: GramophoneState["onLift"];
  const controls = deckControls(host, model, tonearm, camera,
    () => { draw(); schedule(); }, up => onLift?.(up));
  const draw = () => {
    controls.pose(armOrigin, armPosition, reduced, !catRoot.visible || catActionTime < .94);
    poseCat();
    sheenPivot.rotation.y = recordOrigin - record.rotation.y;
    if (!disposed && !contextLost) renderer.render(scene, camera);
  };
  const renderFrame = (time: number) => {
    frame = 0;
    const dt = lastTime ? Math.min((time - lastTime) / 1000, 0.05) : 0;
    lastTime = time;
    controls.tick(dt);
    if (justLanded) justLanded = false;
    else if (spinning && !controls.active) record.rotation.y -= dt * (Math.PI * 2 / 1.8);
    // Idle sway on the horn, with a faint tremble while a record plays.
    idleTime += dt;
    hornPivot.rotation.z = Math.sin(idleTime * 0.7) * 0.014 + (spinning ? Math.sin(idleTime * 41) * 0.0016 : 0);
    hornPivot.rotation.x = Math.sin(idleTime * 0.53 + 1.3) * 0.009;
    shineLevel += (shineTarget - shineLevel) * Math.min(dt * 8, 1);
    eyeX += (eyeTargetX - eyeX) * Math.min(dt * 12, 1);
    eyeY += (eyeTargetY - eyeY) * Math.min(dt * 12, 1);
    shine.intensity = shineLevel * 85;
    for (const entry of hornMaterials) entry.material.roughness = entry.roughness * (1 - 0.35 * shineLevel);
    if (catActionTime < 1.4) {
      catActionTime += dt * 1.3;
      // Reach first, guide the arm, then withdraw the paw.
      catReach = smooth(catActionTime / 0.28) * (1 - smooth((catActionTime - 1.02) / 0.35));
      armPosition = catArmStart + (armTarget - catArmStart) * smooth((catActionTime - 0.28) / 0.65);
    } else {
      catReach = 0;
      const difference = armTarget - armPosition;
      armPosition = Math.abs(difference) < 0.003
        ? armTarget
        : armPosition + difference * Math.min(dt * 9, 1);
    }
    tonearm.rotation.y = armOrigin + armPosition;
    draw();
    schedule();
  };
  const schedule = () => {
    if (disposed || contextLost || (!inView && !controls.active && catActionTime >= 1.4) || reduced || frame) return;
    frame = requestAnimationFrame(renderFrame);
  };
  const stopFrame = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    lastTime = 0;
  };

  const visibility = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    if (inView) {
      draw();
      schedule();
    } else if (!controls.active && catActionTime >= 1.4) {
      stopFrame();
    }
  });
  visibility.observe(host);
  const resize = new ResizeObserver(() => {
    const aspect = host.clientWidth / Math.max(host.clientHeight, 1);
    viewHalfHeight = halfHeight;
    viewHalfWidth = viewHalfHeight * aspect;
    camera.left = -viewHalfWidth;
    camera.right = viewHalfWidth;
    camera.top = viewHalfHeight;
    camera.bottom = -viewHalfHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(host.clientWidth, host.clientHeight);
    draw();
  });
  resize.observe(host);
  renderer.setSize(host.clientWidth, host.clientHeight);
  draw();

  const contextLostHandler = () => {
    contextLost = true;
    stopFrame();
    onContextLost();
  };
  renderer.domElement.addEventListener("webglcontextlost", contextLostHandler);

  const point = new Vector3();
  const toScreen = (object: Object3D, x: number, y: number, z: number, box: DOMRect) => {
    point.set(x, y, z);
    object.localToWorld(point).project(camera);
    return { x: box.left + (point.x + 1) / 2 * box.width, y: box.top + (1 - point.y) / 2 * box.height };
  };

  return {
    catCourier() {
      const cat = catRoot;
      if (!cat) return null;
      const box = renderer.domElement.getBoundingClientRect();
      const foot = toScreen(cat, 0, 0, 0, box);
      return {
        model: cat.clone(true), x: foot.x, y: foot.y,
        scale: box.width / (viewHalfWidth * 2),
        rotation: camera.quaternion.clone().invert(),
        setAway(away: boolean) { cat.visible = !away; draw(); },
      };
    },
    /* Where the platter record sits on screen, and the angle its label art is
       turned to, so a flying DOM record can land exactly on top of it. */
    recordPose(atRest: boolean): RecordPose | null {
      const box = renderer.domElement.getBoundingClientRect();
      if (!box.width || !box.height) return null;
      const spin = record.rotation.y;
      if (atRest) record.rotation.y = recordOrigin;
      record.updateWorldMatrix(true, true);
      let left = Infinity, right = -Infinity, top = Infinity, bottom = -Infinity;
      for (let i = 0; i < 64; i++) {
        const a = (i / 64) * Math.PI * 2;
        const p = toScreen(grooveSurface, Math.cos(a) * RECORD_RADIUS, Math.sin(a) * RECORD_RADIUS, 0, box);
        left = Math.min(left, p.x);
        right = Math.max(right, p.x);
        top = Math.min(top, p.y);
        bottom = Math.max(bottom, p.y);
      }
      const centre = toScreen(label, 0, 0, 0, box);
      const up = toScreen(label, 0, LABEL_RADIUS, 0, box);
      const width = right - left;
      const height = bottom - top;
      const angle = Math.atan2((up.x - centre.x) / width, -(up.y - centre.y) / height) * 180 / Math.PI;
      record.rotation.y = spin;
      record.updateWorldMatrix(true, true);
      return { left, top, width, height, angle };
    },
    needleReady() {
      return !controls.active && record.visible && armTarget !== parked && catActionTime >= .93
        && Math.abs(armPosition - armTarget) < .003;
    },
    update(state: GramophoneState) {
      // The label texture loads while the sleeve record is in flight, so the
      // platter record appears with the right artwork the moment it lands.
      const nextVisible = Boolean(state.art) && state.showRecord;
      if (nextVisible && !record.visible) justLanded = true;
      record.visible = nextVisible;
      onLift = state.onLift;
      spinning = state.spinning && record.visible;
      reduced = state.reducedMotion;
      const nextArmTarget = state.needle === null ? parked : -0.52 * state.needle;
      if (catReachLeg && !reduced && Math.abs(nextArmTarget - armTarget) > 0.12) {
        catArmStart = armPosition;
        catActionTime = 0;
      }
      armTarget = nextArmTarget;
      if (reduced || armTarget === parked) {
        catActionTime = Infinity;
        catReach = 0;
        if (reduced) stopFrame();
        armPosition = armTarget;
        tonearm.rotation.y = armOrigin + armPosition;
      }

      if (art !== state.art) {
        const nextArt = state.art;
        art = nextArt;
        label.visible = false;
        for (const part of printedLabel) part.visible = true;
        labelMaterial.map = placeholderMap;
        record.rotation.y = recordOrigin;
        labelTexture?.dispose();
        labelTexture = null;
        if (nextArt) {
          labelTexture = textureLoader.load(nextArt, (texture) => {
            if (disposed || labelTexture !== texture) {
              texture.dispose();
              return;
            }
            texture.colorSpace = SRGBColorSpace;
            texture.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
            renderer.initTexture(texture); // upload now, not on the landing frame
            labelMaterial.map = texture;
            for (const part of printedLabel) part.visible = false;
            label.visible = true;
            if (inView) draw();
          });
        }
      }

      if (inView) draw();
      schedule();
    },
    dispose() {
      disposed = true;
      controls.dispose();
      stopFrame();
      visibility.disconnect();
      resize.disconnect();
      renderer.domElement.removeEventListener("webglcontextlost", contextLostHandler);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      scene.remove(shine);
      shine.dispose();
      renderer.domElement.remove();
      record.remove(label, grooveSurface, sheenPivot);
      placeholderMap.dispose();
      grooveSurface.geometry.dispose();
      grooveMaterial.dispose();
      grooveTexture.dispose();
      sheen.geometry.dispose();
      sheenMaterial.dispose();
      sheenTexture.dispose();
      label.geometry.dispose();
      labelMaterial.dispose();
      labelTexture?.dispose();
      disposeModel(model);
      environment.dispose();
      renderer.dispose();
    },
  };
}
