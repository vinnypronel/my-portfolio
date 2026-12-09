import { BoxGeometry, Group, Mesh, MeshStandardMaterial, type Object3D } from "three";

// +Z is the muzzle, Y=0 is the contact plane. Keep pivots named so
// the courier can pose a clone without retaining references to the original.
export function createTabbyModel() {
  const model = new Group();
  model.name = "Tabby Cat Model";
  const materials = [0x656870, 0x2b2d35, 0xe4ddd0, 0xe79589, 0xffcd55, 0x241e20, 0xfff8de, 0x797e87]
    .map(color => new MeshStandardMaterial({ color, roughness: 0.91 }));
  const [fur, stripe, cream, pink, gold, ink, light, sand] = materials;
  const cube = new BoxGeometry();
  function group(parent: Group, name: string) {
    const pivot = new Group();
    pivot.name = name;
    parent.add(pivot);
    return pivot;
  }
  function box(parent: Group, material: MeshStandardMaterial, x: number, y: number, z: number, w: number, h: number, d: number) {
    const mesh = new Mesh(cube, material);
    mesh.position.set(x, y, z);
    mesh.scale.set(w, h, d);
    mesh.castShadow = mesh.receiveShadow = true;
    parent.add(mesh);
  }

  const body = group(model, "Tabby Body Motion");
  const spine = group(body, "Spine");
  box(spine, fur, 0, 0, 0, .46, .44, 1);
  for (const z of [-.33, -.09, .15]) {
    box(spine, stripe, 0, .14, z, .466, .166, .085);
    box(spine, stripe, 0, .018, z + .02, .466, .08, .045);
  }
  const chest = group(body, "Chest");
  box(chest, fur, 0, 0, 0, .44, .42, .34);
  box(chest, cream, 0, .03, .17, .29, .31, .035);
  box(chest, cream, 0, -.16, .17, .16, .07, .035);

  const head = group(body, "Tabby Head");
  box(head, sand, 0, .02, 0, .6, .42, .45);
  box(head, fur, 0, -.21, 0, .48, .06, .39);
  box(head, cream, 0, -.165, .225, .22, .09, .085);
  box(head, stripe, 0, -.12, .275, .04, .055, .03);
  box(head, pink, 0, -.075, .293, .072, .05, .03);
  for (const x of [-.09, 0, .09]) {
    const h = x ? .095 : .14;
    box(head, stripe, x, .233 - h / 2, .145, .045, h, .17);
  }
  const eyes: Group[] = [];
  for (const s of [-1, 1]) {
    box(head, fur, s*.2, .28, 0, .18, .12, .14);
    box(head, fur, s*.225, .365, 0, .13, .05, .12);
    box(head, stripe, s*.25, .415, 0, .08, .05, .1);
    box(head, pink, s*.215, .285, .071, .095, .09, .012);
    box(head, pink, s*.235, .35, .064, .055, .04, .012);
    box(head, ink, s*.155, .021, .226, .128, .135, .014);
    box(head, gold, s*.155, .011, .235, .112, .111, .012);
    const pupil = group(head, s < 0 ? "Tabby Left Pupil" : "Tabby Right Pupil");
    pupil.position.set(s*.155, .014, .243);
    box(pupil, ink, 0, 0, 0, .047, .08, .01);
    box(pupil, light, -.017, .032, .007, .02, .02, .008);
    eyes.push(pupil);
    box(head, cream, s*.083, -.108, .245, .14, .09, .086);
    for (const y of [-.065, -.145])
      box(head, stripe, s*.255, y, .11, .096, .04, .239);
  }

  const legs: Group[] = [];
  for (const front of [true, false]) for (const s of [-1, 1]) {
    const leg = group(body, `Tabby ${front ? "Front" : "Hind"} ${s < 0 ? "Left" : "Right"} Leg`);
    legs.push(leg);
    const upper = group(leg, "Upper");
    const lower = group(leg, "Lower");
    const paw = group(leg, "Paw");
    // Unit-length bones are fitted between the joints by the pose function.
    box(upper, fur, 0, -.43, 0, front ? .155 : .225, 1.22, front ? .165 : .32);
    box(upper, stripe, 0, -.48, 0, front ? .16 : .23, .18, front ? .17 : .325);
    box(lower, sand, 0, -.5, 0, .135, 1.12, .14);
    box(lower, stripe, 0, -.32, 0, .14, .19, .145);
    box(paw, cream, 0, -.01, .04, .175, .12, .22);
    box(paw, sand, 0, -.035, .15, .019, .06, .006);
  }
  const tail = group(body, "Tabby Tail");
  let joint = tail;
  for (let i = 0; i < 9; i++) {
    joint = group(joint, "Tail " + i);
    if (i) joint.position.z = -.12;
    box(joint, i === 8 || i % 3 === 1 ? stripe : fur, 0, 0, -.06, .113, .112, .145);
  }
  setTabbyStandingBlend(model, 0);
  return { model, body, head, tail, legs, eyes, materials };
}

function bone(part: Object3D, dy: number, dz: number) {
  part.rotation.x = Math.atan2(-dz, -dy);
  part.scale.y = Math.hypot(dy, dz);
}

export function setTabbyStandingBlend(model: Object3D, standing: number,
  { step = 0, stride = 0, flight = 0, crouch = 0 } = {}) {
  const body = model.getObjectByName("Tabby Body Motion");
  if (!body) return;
  const sit = 1 - standing;
  const air = Math.sin(Math.PI * flight);
  const dip = .14 * crouch + .013 * stride * Math.sin(step * 4 * Math.PI);
  body.rotation.x = -.29 * Math.sin(2 * Math.PI * flight);
  const spine = body.getObjectByName("Spine")!;
  spine.position.set(0, .61 - .09 * sit - dip, -.04 - .06 * sit);
  spine.rotation.x = -.79 * sit;
  spine.scale.z = 1 - .13 * sit;
  body.getObjectByName("Chest")!.position.set(0, .66 + .06 * sit - dip, .39 - .21 * sit);
  const head = body.getObjectByName("Tabby Head")!;
  head.position.set(0, .91 + .11 * sit - dip, .55 - .35 * sit);
  head.rotation.set(-body.rotation.x * .65, 0, 0);
  const tail = body.getObjectByName("Tabby Tail")!;
  tail.position.set(.09 * sit, .62 - .5 * sit - dip, -.48);
  tail.rotation.set(0, 0, 0);
  // Curl beside the haunch at rest and raise the tip during a walk.
  for (let i = 0; i < 9; i++) {
    const joint = tail.getObjectByName("Tail " + i)!;
    joint.rotation.y = -sit * (i === 0 ? .9 : i < 5 ? .52 : .1);
    joint.rotation.x = standing * (1 - .86 * air) * (i < 4 ? .34 : i > 6 ? -.38 : 0);
  }
  for (const leg of body.children) {
    if (!leg.name.endsWith(" Leg")) continue;
    const front = leg.name.includes("Front");
    const side = leg.name.includes("Left") ? -1 : 1;
    const phase = 2 * Math.PI * (step + (side < 0 ? .5 : 0) + (front ? -.22 : 0));
    const lift = stride * Math.max(0, Math.cos(phase));
    const height = (front ? .55 + .07 * sit : .55 - .25 * sit) - dip;
    leg.position.set(side * (front ? .125 : .174 + .06 * sit), height,
      front ? .37 - .15 * sit : -.38 + .02 * sit);
    leg.rotation.set(0, 0, 0);
    leg.scale.setScalar(1);
    const [upper, lower, paw] = leg.children;
    const y = .07 - height + .095 * lift + air * (front ? .27 - .22 * flight : .08 + .21 * flight);
    const z = (front ? .025 : .14 * sit) + .16 * stride * Math.sin(phase)
      + air * (front ? .37 : -.48 + .52 * flight);
    const bend = .055 * lift + .09 * crouch + .07 * air;
    const kneeY = y * .5 + (front ? 0 : .08 * sit);
    const kneeZ = z * .5 + (front ? -.012 - bend : .08 + .14 * sit + bend);
    bone(upper, kneeY, kneeZ);
    lower.position.set(0, kneeY, kneeZ);
    bone(lower, y - kneeY, z - kneeZ);
    paw.position.set(0, y, z);
    paw.rotation.x = air * (front ? -.24 : .66);
  }
}
