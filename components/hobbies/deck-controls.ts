import { Object3D, OrthographicCamera, PropertyBinding, Vector3 } from "three";
import { deckSounds } from "./deck-sounds";

// Project native hit targets onto the moving meshes. Only the arm captures
// touch gestures, leaving the rest of the room scrollable.
export function deckControls(host: HTMLElement, model: Object3D, arm: Object3D,
  camera: OrthographicCamera, redraw: () => void, lifted: (up: boolean) => void) {
  const buttons: HTMLButtonElement[] = [];
  const sounds = deckSounds();
  const find = (name: string) => model.getObjectByName(PropertyBinding.sanitizeNodeName(name))!;
  function target(name: string) {
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-label", name);
    Object.assign(button.style, {position: "absolute", pointerEvents: "auto", cursor: "pointer",
      border: "none", padding: "0", background: "transparent", borderRadius: "999px"});
    host.append(button);
    buttons.push(button);
    return button;
  }
  const point = new Vector3();
  function screen(part: Object3D) {
    part.getWorldPosition(point).project(camera);
    return {x: (1 + point.x) / 2, y: (1 - point.y) / 2};
  }
  const grip = target("Lift and move tonearm");
  grip.style.touchAction = "none";
  grip.style.cursor = "grab";
  const tip = find("Pickup cartridge");
  const keys = ["Speed dial", "Play button", "Lift button"].map((name, i) => {
    const part = find(name);
    const button = target("Press decorative " + name.toLowerCase());
    const prefix = ["Speed_dial", "Play_symbol", "Lift_mark"][i];
    const parts = part.parent!.children.filter(p => p === part || p.name.startsWith(prefix));
    const base = parts.map(p => p.position.y);
    let timer = 0;
    function press(down: boolean) {
      parts.forEach((p, j) => { p.position.y = base[j] - (down ? .024 : 0); });
      button.style.background = down ? "#ffffff38" : "transparent";
      redraw();
    }
    button.onpointerdown = event => {
      window.clearTimeout(timer);
      button.setPointerCapture(event.pointerId);
      sounds.buttonDown(i);
      press(true);
    };
    button.onlostpointercapture = () => {
      timer = window.setTimeout(() => { press(false); sounds.buttonUp(i); }, 90);
    };
    button.onclick = e => {
      if (!e.detail) {
        sounds.buttonDown(i);
        press(true);
        timer = window.setTimeout(() => { press(false); sounds.buttonUp(i); }, 145);
      }
    };
    return {part, button, dispose: () => window.clearTimeout(timer)};
  });

  let pointer: number | null = null;
  let lastAngle = 0, offset = 0, velocity = 0, lift = 0;
  let travelSinceSound = 0;
  let active = false, reduced = false, rest = 0;
  const roll = arm.rotation.z;
  function angle(e: PointerEvent) {
    const rect = host.getBoundingClientRect();
    const pivot = screen(arm);
    // Undo the foreshortening of the horizontal plane in the camera.
    return Math.atan2(e.clientX - rect.left - pivot.x * rect.width,
      (e.clientY - rect.top - pivot.y * rect.height) / .45);
  }
  function raise() {
    if (!active) { active = true; lifted(true); sounds.armLift(); }
    lift = 1;
    velocity = 0;
    redraw();
  }
  function settle() {
    if (active) sounds.armSettle();
    offset = velocity = lift = 0;
    active = false;
    lifted(false);
  }
  grip.onpointerdown = e => {
    if (!e.isPrimary || e.button !== 0) return;
    pointer = e.pointerId;
    lastAngle = angle(e);
    grip.setPointerCapture(pointer);
    grip.style.cursor = "grabbing";
    raise();
  };
  grip.onpointermove = e => {
    if (e.pointerId !== pointer) return;
    const next = angle(e);
    const delta = Math.atan2(Math.sin(next - lastAngle), Math.cos(next - lastAngle));
    offset = Math.max(-.72 - rest, Math.min(1.12 - rest, offset + delta));
    travelSinceSound += Math.abs(delta);
    if (travelSinceSound > .12) { sounds.armMove(); travelSinceSound = 0; }
    lastAngle = next;
    redraw();
  };
  grip.onlostpointercapture = () => {
    pointer = null;
    grip.style.cursor = "grab";
    if (reduced) settle();
    redraw();
  };
  grip.onclick = e => {
    if (!e.detail && !active && !reduced) { offset = rest > .5 ? -.35 : .35; raise(); }
  };

  return {
    get active() { return active; },
    tick(dt: number) {
      if (!active || pointer !== null) return;
      // Substeps keep the damped spring stable on slower frames.
      for (let left = dt; left > 0; left -= .008) {
        const h = Math.min(left, .008);
        velocity += (-235 * offset - 20 * velocity) * h;
        offset += velocity * h;
      }
      if (Math.abs(offset) < .015 && Math.abs(velocity) < .16)
        lift = Math.max(0, lift - dt * 7);
      if (lift === 0) settle();
    },
    pose(origin: number, position: number, reduce: boolean, busy: boolean) {
      reduced = reduce;
      rest = position;
      if (active && reduced && pointer === null) settle();
      grip.disabled = busy && !active;
      arm.rotation.y = origin + position + offset;
      arm.rotation.z = roll - lift * .09;
      const a = screen(arm), b = screen(tip);
      const dx = b.x - a.x, dy = b.y - a.y;
      Object.assign(grip.style, {left: (a.x+b.x)*50+"%", top: (a.y+b.y)*50+"%",
        width: (Math.hypot(dx,dy)*100+2)+"%", height: "max(18px, 3.6%)",
        transform: "translate(-50%, -50%) rotate("+Math.atan2(dy,dx)+"rad)"});
      keys.forEach(({button, part}) => {
        const p = screen(part);
        Object.assign(button.style, {left:p.x*100+"%", top:p.y*100+"%",
          width:"3.1%", height:"3%", transform:"translate(-50%, -50%)"});
      });
    },
    dispose() { keys.forEach(k => k.dispose()); buttons.forEach(b => b.remove()); sounds.dispose(); },
  };
}
