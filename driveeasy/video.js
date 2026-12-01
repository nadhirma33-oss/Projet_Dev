// Plays the "how it works" video inside the existing .video-box on the home page.
// The page design is unchanged: the box keeps its size, colour and rounded corners.
let videoBox = document.querySelector(".video-box");

if (videoBox) {
  let video = document.createElement("video");
  video.src = "how-it-works.mp4";
  video.poster = "images/video-poster.jpg";
  video.controls = true;
  video.preload = "metadata";
  video.setAttribute("playsinline", "");
  video.style.width = "100%";
  video.style.height = "100%";
  video.style.borderRadius = "16px";
  video.style.objectFit = "contain";
  video.style.background = "#1b2333";

  videoBox.innerHTML = "";
  videoBox.appendChild(video);

  // The "Watch our 90-second guide" link scrolls to the video and plays it.
  let guideLink = document.querySelector(".how a[href='#']");
  if (guideLink) {
    guideLink.addEventListener("click", function (event) {
      event.preventDefault();
      videoBox.scrollIntoView({ behavior: "smooth", block: "center" });
      video.play();
    });
  }
}
