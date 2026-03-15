let slideIndex = 0;
function showSlides(index) {
    const slides = document.querySelectorAll('.slide');
    if (index >= slides.length) slideIndex = 0;
    if (index < 0) slideIndex = slides.length - 1;
        
    slides.forEach((slide, i) => {
        slide.style.display = i === slideIndex ? 'block' : 'none';
    });
}
function changeSlide(n) {
    slideIndex += n;
    showSlides(slideIndex);
}
// Show the first slide initially
showSlides(slideIndex);

