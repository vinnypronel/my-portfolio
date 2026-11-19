export const deafSharkFootage = "/work-experience/deaf-opening";

let handoff: { video: HTMLVideoElement; timeout: number } | undefined;

export function createDeafSharkFootage() {
  const video = document.createElement("video");
  video.muted = true;
  video.loop = true;
  video.playsInline = true;
  video.disablePictureInPicture = true;
  video.setAttribute("aria-hidden", "true");
  video.addEventListener("playing", () => { video.dataset.playing = "true"; }, { once: true });
  video.src = `${deafSharkFootage}.mp4`;
  return video;
}

export function playDeafSharkFootage(video: HTMLVideoElement) {
  void video.play().catch(() => { /* The poster stays visible if playback is unavailable. */ });
}

export function passDeafSharkFootage(video: HTMLVideoElement) {
  handoff = {
    video,
    timeout: window.setTimeout(() => {
      if (handoff?.video !== video) return;
      handoff = undefined;
      video.pause();
    }, 5000),
  };
}

export function takeDeafSharkFootage() {
  if (!handoff) return;
  const { video, timeout } = handoff;
  window.clearTimeout(timeout);
  handoff = undefined;
  return video;
}
