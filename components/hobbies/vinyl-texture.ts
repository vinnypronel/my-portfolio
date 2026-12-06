// Shared by sleeve records, the flying disc and the WebGL platter.
let surface: HTMLCanvasElement | undefined;
let url: string | undefined;
export function vinylCanvas() {
  if (surface) return surface;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 512;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#171717";
  ctx.fillRect(0, 0, 512, 512);
  for (let r = 96, i = 0; r < 251; r += 6.5, i++) {
    ctx.strokeStyle = i % 6 === 0 ? "#111111" : "#383838";
    ctx.lineWidth = i % 6 === 0 ? 4 : 2.3;
    ctx.beginPath(); ctx.arc(256, 256, r, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.strokeStyle = "#454545"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(256, 256, 254, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = "#e2cfa7";
  ctx.beginPath(); ctx.arc(256, 256, 256 * .355, 0, Math.PI * 2); ctx.fill();
  return surface = canvas;
}
export function vinylTextureUrl() {
  return url ??= vinylCanvas().toDataURL();
}
