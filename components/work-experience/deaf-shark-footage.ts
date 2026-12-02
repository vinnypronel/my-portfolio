export const deafSharkFootage = "/work-experience/deaf-opening";

export function createDeafSharkFootage() {
  const video = document.createElement("video");
  video.muted = true;
  video.loop = false;
  video.playsInline = true;
  video.disablePictureInPicture = true;
  video.setAttribute("aria-hidden", "true");
  video.src = `${deafSharkFootage}.mp4`;
  return video;
}
