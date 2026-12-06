import {
  AmbientLight,
  CanvasTexture,
  CircleGeometry,
  DirectionalLight,
  Group,
  Mesh,
  MeshBasicMaterial,
  OrthographicCamera,
  Quaternion,
  Plane,
  Scene,
  SRGBColorSpace,
  TextureLoader,
  Vector3,
  WebGLRenderer,
} from "three";
import type { GramophoneHandle } from "./GramophoneView";
import { vinylCanvas } from "./vinyl-texture";
import { setTabbyStandingBlend } from "./cat-model";

type Point = { x: number; y: number };
type Trip = "to-player" | "to-sleeve";
const smooth = (value: number) => {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
};

function rackPosition(sleeve: HTMLElement) {
  const bounds = sleeve.getBoundingClientRect();
  if (bounds.top < 90 || bounds.bottom > innerHeight) return null;

  const slot = sleeve.closest("li");
  const index = Number(slot?.dataset.slot);
  const rail = slot?.closest("ol")?.parentElement?.querySelector(
    `[data-rail="${Math.floor(index / 3)}"]`
  )?.getBoundingClientRect();
  const vinyl = sleeve.nextElementSibling as HTMLElement | null;
  if (!slot || !rail?.width || !vinyl) return null;
  const projection = new DOMMatrix(getComputedStyle(slot).transform);
  const slope = rail.height / rail.width;
  const side = 1;
  const radius = vinyl.offsetWidth / 2;
  const rackSize = radius * 2.48;
  const openingX = bounds.left + bounds.width / 2 - projection.c * sleeve.offsetHeight / 2;
  const openingY = bounds.top + projection.b * sleeve.offsetWidth / 2;
  const railAt = (x: number) => ({ x, y: rail.top + (x - rail.left) * slope });
  const shelf = railAt(openingX - side * (rackSize * .82 + radius * .74));
  const approach = index % 3 === 0 ? shelf : railAt(Math.max(rail.left + rackSize * .48, shelf.x - rackSize * .67));
  const rackFacing = (direction: number) => new Quaternion()
    .setFromAxisAngle(new Vector3(0, 0, 1), -Math.atan(slope))
    .multiply(new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), .22))
    .multiply(new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), direction * 1.43));

  return { row: Math.floor(index / 3), vinyl, side, radius, rackSize, slope,
    openingX, openingY, railAt, shelf, approach, rackFacing };
}

export async function retrieveRecord(
  view: GramophoneHandle,
  sleeve: HTMLElement,
  platforms: HTMLElement[],
  art: string,
  current: () => boolean,
  pickup: () => void,
  land: () => void,
  trip: Trip = "to-player",
  previous?: { sleeve: HTMLElement; art: string; pickup: () => void },
) {
  const source = view.catCourier();
  const target = view.recordPose(true);
  if (!source || !target || !platforms.length) return false;
  const next = rackPosition(sleeve);
  const old = previous && rackPosition(previous.sleeve);
  if (!next || (previous && !old) || source.y > innerHeight) return false;
  let rack = old || next;
  const renderer = new WebGLRenderer({ alpha: true, antialias: true });
  renderer.setSize(innerWidth, innerHeight);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  Object.assign(renderer.domElement.style, { position: "fixed", inset: "0", pointerEvents: "none", zIndex: "60" });
  renderer.domElement.setAttribute("aria-hidden", "true");
  const scene = new Scene();
  const camera = new OrthographicCamera(0, innerWidth, 0, -innerHeight, 0.1, 2000);
  camera.position.z = 1000;
  scene.add(new AmbientLight(0xffffff, 2.1));
  const key = new DirectionalLight(0xfff2e6, 2.4);
  key.position.set(-300, 500, 700);
  scene.add(key);

  const cat = source.model;
  cat.visible = true;
  cat.position.set(source.x, -source.y, 0);
  cat.scale.setScalar(source.scale);
  cat.quaternion.copy(source.rotation);
  scene.add(cat);

  const catModel = cat.getObjectByName("Tabby Cat Model") ?? cat;
  setTabbyStandingBlend(catModel, 0);
  const head = catModel.getObjectByName("Tabby Head");
  const texture = new CanvasTexture(vinylCanvas());
  texture.colorSpace = SRGBColorSpace;
  const record = new Group();
  const disc = new Mesh(new CircleGeometry(0.82, 64), new MeshBasicMaterial({ map: texture, toneMapped: false }));
  record.add(disc);

  let labelTexture: Awaited<ReturnType<TextureLoader["loadAsync"]>> | undefined;
  let label: Mesh | undefined;
  let active = false;
  let pickedUp = false;
  let delivered = false;
  let carried = false;
  let position = { x: source.x, y: source.y };
  let oldLabel: Awaited<ReturnType<TextureLoader["loadAsync"]>> | undefined;
  const mouthLocal = new Vector3(0, -0.105, 0.3);
  const mouthWorld = new Vector3();
  const draw = () => {
    if (carried && head) {
      const { radius } = rack;
      const carryScale = radius / .82;
      mouthWorld.copy(mouthLocal);
      head.localToWorld(mouthWorld);
      const forward = new Vector3(0, 0, 1).applyQuaternion(cat.quaternion).x;
      const grip = .74 * forward;
      record.rotation.set(0, 0, 0);
      record.scale.set(carryScale, carryScale * .62, 1);
      record.position.set(mouthWorld.x + radius * grip,
        mouthWorld.y - radius * .62 * Math.sqrt(1 - grip * grip), mouthWorld.z);
    }
    renderer.render(scene, camera);
  };
  // Chain poses on the same frame clock, avoiding an idle frame at each joint.
  let lastPoseTime = 0;
  const animate = (duration: number, update: (t: number) => void) => new Promise<boolean>((resolve) => {
    let start = lastPoseTime;
    const tick = (time: number) => {
      if (!current() || document.hidden) { resolve(false); return; }
      start ||= time;
      lastPoseTime = time;
      const t = Math.min(1, (time - start) / duration);
      update(t);
      draw();
      if (t < 1) requestAnimationFrame(tick);
      else resolve(true);
    };
    requestAnimationFrame(tick);
  });

  let seated = true;
  const hop = async (to: Point) => {
    const {shelf, approach, rackSize, rackFacing} = rack;
    const from = position;
    const dx = to.x - from.x;
    const size = source.scale * catModel.scale.x;
    const run = from === shelf ? 0 : Math.sign(dx) * Math.min(Math.abs(dx) * .24, size * .65);
    const startRotation = cat.quaternion.clone();
    const facing = source.rotation.clone().multiply(new Quaternion().setFromAxisAngle(
      new Vector3(0, 1, 0), dx >= 0 ? .78 : -1.83));
    const walked = await animate(seated ? 200 : 115, (t) => {
      const step = smooth(t);
      const posture = seated ? smooth(t / .38) : 1;
      const stride = Math.min(1, Math.abs(run) / (size * .5)) * Math.sin(Math.PI * t) * posture;
      setTabbyStandingBlend(catModel, posture, { step, stride, crouch: smooth((t - .74) / .26) });
      cat.position.set(from.x + run * step, -from.y, 0);
      cat.quaternion.slerpQuaternions(startRotation, facing, smooth(t / .42));
    });
    if (!walked) return false;
    seated = false;
    const startSize = cat.scale.x;
    const endSize = to === approach ? rackSize / catModel.scale.x : source.scale;
    const clearance = (from.y + to.y) / 2 - 68 - 1.22 * catModel.scale.x * Math.max(startSize, endSize);
    const height = Math.min(110, 46 + Math.abs(dx) * .18, Math.max(16, clearance));
    const ok = await animate(310, (t) => {
      const flight = Math.min(1, Math.max(0, (t - .1) / .69));
      const jump = 4 * flight * (1 - flight);
      const crouch = 1 - smooth(t / .1)
        + smooth((t - .79) / .08) * (1 - smooth((t - .87) / .13));
      cat.position.set(from.x + run + (dx - run) * flight,
        -from.y - (to.y - from.y) * flight + height * jump, 0);
      setTabbyStandingBlend(catModel, 1, { flight, crouch });
      cat.scale.setScalar(startSize + (endSize - startSize) * smooth(flight));
      if (to === approach) cat.quaternion.slerpQuaternions(facing, rackFacing(1), smooth(flight));
    });
    position = to;
    if (ok && to.x === source.x && to.y === source.y) {
      seated = true;
      return animate(160, t => {
        cat.quaternion.slerpQuaternions(facing, source.rotation, smooth(t));
        setTabbyStandingBlend(catModel, 1 - smooth(t));
      });
    }
    return ok;
  };

  try {
    labelTexture = await new TextureLoader().loadAsync(art);
    if (previous) {
      oldLabel = await new TextureLoader().loadAsync(previous.art);
      oldLabel.colorSpace = SRGBColorSpace;
    }
    labelTexture.colorSpace = SRGBColorSpace;
    if (!current()) return true;
    label = new Mesh(new CircleGeometry(0.82 * 0.32, 48), new MeshBasicMaterial({ map: oldLabel ?? labelTexture, toneMapped: false }));
    label.position.z = 0.003;
    record.add(label);
    document.body.appendChild(renderer.domElement);
    source.setAway(true);
    active = true;

    const stops = platforms.map((platform) => {
      const rect = platform.getBoundingClientRect();
      return { x: rect.left + rect.width / 2, y: rect.top };
    }).sort((a, b) => b.y - a.y);

    for (const stopRack of old ? [old, next] : [next]) {
      rack = stopRack;
      const { vinyl, side, radius, rackSize, slope, openingX, openingY, railAt, shelf, approach, rackFacing } = rack;
      const carryScale = radius / .82;
      const perch = stops.reduce((best, point) =>
        Math.abs(point.y - shelf.y) < Math.abs(best.y - shelf.y) ? point : best);
      const route = [perch];
      const returning = rack === old || trip === "to-sleeve";
      if (returning) {
        if (previous) {
          vinyl.style.opacity = "0";
          previous.pickup();
        } else {
          pickup();
          pickedUp = true;
        }
        carried = true;
        scene.add(record);
      }
      if (old && rack === next) {
        // Stay on the rack. Walk along a shared ledge or spring between tiers.
        const start = cat.quaternion.clone();
        const dx = shelf.x - old.shelf.x;
        const walking = old.row === rack.row;
        const facing = rackFacing(Math.sign(dx) || side);
        if (!await animate(walking ? 325 : 390, t => {
          const travel = smooth((t - .12) / .76);
          const arc = walking ? 0 : 4 * travel * (1 - travel);
          cat.position.set(old.shelf.x + dx * travel,
            -old.shelf.y + (old.shelf.y - shelf.y) * travel + arc * rackSize * .52, 0);
          cat.quaternion.slerpQuaternions(start, facing, smooth(t / .28))
            .slerp(rackFacing(side), smooth((t - .68) / .32));
          setTabbyStandingBlend(catModel, 1, walking
            ? { step: travel * 1.5, stride: Math.min(1, Math.abs(dx) / rackSize) * Math.sin(Math.PI * travel) }
            : { flight: travel, crouch: Math.max(0, 1 - Math.abs(t - .12) / .12, 1 - Math.abs(t - .88) / .12) });
        })) return true;
      } else {
        for (const stop of [...route, approach]) if (!await hop(stop)) return true;
        if (approach !== shelf && !await animate(220, t => {
          const walk = smooth(t / (side < 0 ? .65 : 1));
          const foot = railAt(approach.x + (shelf.x - approach.x) * walk);
          cat.position.set(foot.x, -foot.y, 0);
          cat.quaternion.slerpQuaternions(rackFacing(1), rackFacing(side), smooth((t - .62) / .38));
          setTabbyStandingBlend(catModel, 1, { step: walk, stride: Math.sin(Math.PI * walk) });
        })) return true;
      }
      position = shelf;

      // The rail supports three paws. Aim the fourth at the jacket and solve
      // the muzzle position from the same rim point used to translate the disc.
      const paw = catModel.getObjectByName(`Tabby Front ${side > 0 ? "Left" : "Right"} Leg`)!;
      const chest = catModel.getObjectByName("Chest")!;
      const jacket = new Plane(new Vector3(slope, 1, 0), openingY - slope * openingX).normalize();
      renderer.localClippingEnabled = true;
      const clip = (enabled: boolean) => {
        for (const mesh of [disc, label!]) {
          (mesh.material as MeshBasicMaterial).clippingPlanes = enabled ? [jacket] : [];
        }
      };
      const poseGrip = (reach: number, lift: number) => {
        setTabbyStandingBlend(catModel, 1, { crouch: reach * (1 - lift) * .58 });
        head!.rotation.y = -side * .28 * reach;
        head!.rotation.x = reach * (.19 - .31 * lift);
        const mouth = head!.localToWorld(mouthLocal.clone());
        const flatten = 1.07 - .71 * lift;
        const cx = openingX + radius * (-.055 + .13 * lift);
        const cy = -openingY + radius * (-.58 + 1.06 * lift);
        const bite = new Vector3(cx - side * .74 * radius,
          cy + .673 * radius * flatten, mouth.z);
        const body = head!.parent!;
        const shift = body.worldToLocal(bite.clone()).sub(body.worldToLocal(mouth.clone())).multiplyScalar(reach);
        head!.position.add(shift);
        chest.position.addScaledVector(shift, .48);
        const brace = body.worldToLocal(new Vector3(openingX - side * radius,
          -openingY - .56 * radius, mouth.z + .08 * rackSize)).sub(paw.position);
        const rest = new Vector3(0, .06 - paw.position.y, .065);
        paw.scale.setScalar(1 + reach * (brace.length() / rest.length() - 1));
        paw.quaternion.slerp(new Quaternion().setFromUnitVectors(rest.normalize(), brace.normalize()), reach);
        // Blend from the shallow extraction angle to the carrying angle only
        // after the lower rim clears the sleeve.
        const aspect = .62 + reach * (flatten - .62);
        head!.localToWorld(mouth.copy(mouthLocal));
        record.scale.set(carryScale, carryScale * aspect, 1);
        record.position.set(mouth.x + side * .74 * radius,
          mouth.y - .673 * radius * aspect, mouth.z);
      };
      carried = false;
      if (!returning) {
        // Settle hover lift before matching the exposed crescent.
        vinyl.style.transform = "none";
        if (!await animate(210, t => poseGrip(smooth(t), 0))) return true;
        pickup();
        pickedUp = true;
        scene.add(record);
        clip(true);
        if (!await animate(380, t => poseGrip(1, smooth((t - .19) / .81)))) return true;
        clip(false);
        if (!await animate(125, t => poseGrip(1 - smooth(t), 1))) return true;
        carried = true;
        for (const stop of [...route].reverse().concat([{ x: source.x, y: source.y }])) if (!await hop(stop)) return true;

        carried = false;
        const from = record.position.clone();
        const fromScale = record.scale.clone();
        const fromRotation = record.quaternion.clone();
        const end = new Vector3(target.left + target.width / 2, -(target.top + target.height / 2), 40);
        const finalRotation = new Quaternion().setFromAxisAngle(new Vector3(0, 0, 1), -target.angle * Math.PI / 180);
        if (!await animate(210, (t) => {
          const e = smooth(t);
          record.position.lerpVectors(from, end, e);
          record.quaternion.copy(fromRotation).slerp(finalRotation, e);
          record.scale.set(fromScale.x + (target.width / 1.64 - fromScale.x) * e, fromScale.y + (target.height / 1.64 - fromScale.y) * e, 1);
        })) return true;
        delivered = true;
        land();
        await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
      } else {
        if (!await animate(155, t => poseGrip(smooth(t), 1))) return true;
        clip(true);
        if (!await animate(285, t => poseGrip(1, 1 - smooth(t)))) return true;
        scene.remove(record);
        clip(false);
        if (rack === old) {
          vinyl.style.removeProperty("opacity");
          (label.material as MeshBasicMaterial).map = labelTexture;
          if (!await animate(120, t => poseGrip(1 - smooth(t), 0))) return true;
          continue;
        }
        delivered = true;
        land();
        if (!await animate(155, t => poseGrip(1 - smooth(t), 0))) return true;
        for (const stop of [...route].reverse().concat([{ x: source.x, y: source.y }])) if (!await hop(stop)) return true;
      }
    }
    return true;
  } catch (error) {
    console.warn("Cat retrieval unavailable", error);
    return false;
  } finally {
    // If a second selection interrupts the return trip, finish the record's
    // state transition so it cannot disappear between the platter and sleeve.
    if (pickedUp && !delivered && current()) land();
    if (old && current()) old.vinyl.style.removeProperty("opacity");
    const vinyl = next.vinyl;
    oldLabel?.dispose();
    if (trip === "to-player" && vinyl.style.transform === "none") vinyl.style.removeProperty("transform");
    if (active) source.setAway(false);
    renderer.domElement.remove();
    renderer.dispose();
    texture.dispose();
    labelTexture?.dispose();
    disc.geometry.dispose();
    (disc.material as MeshBasicMaterial).dispose();
    label?.geometry.dispose();
    (label?.material as MeshBasicMaterial | undefined)?.dispose();
  }
}
