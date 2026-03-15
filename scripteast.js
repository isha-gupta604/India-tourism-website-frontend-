function playVideo(videoPath) {
    const videoPlayer = document.getElementById('videoPlayer');
    const videoSource = document.getElementById('videoSource');
    videoSource.src = videoPath;
    videoPlayer.load(); // Reload the video with the new source
    videoPlayer.play(); // Autoplay the video
}

// Autoplay the first video by default
window.onload = () => {
    playVideo('vids/assam.mp4');
};
/*const carousels = document.querySelectorAll('.carousel');

carousels.forEach(carousel => {
  const carouselImages = carousel.querySelector('.carousel-images');
  const images = carousel.querySelectorAll('.carousel-images img');

  let currentIndex = 0;
  const totalImages = images.length;

  function changeSlide() {
    currentIndex++;
    if (currentIndex === totalImages) {
      currentIndex = 0;
    }
    carouselImages.style.transform = `translateX(${-currentIndex * 100}%)`;
  }
  setInterval(changeSlide, 3000);
});*/

