document.querySelectorAll(".carousel").forEach(function(carousel){

    const imagesContainer = carousel.querySelector(".carousel-images");
    const images = imagesContainer.querySelectorAll("img");

    let index = 0;

    function slideImages(){
        index++;

        if(index >= images.length){
            index = 0;
        }

        imagesContainer.style.transform = "translateX(" + (-index * 100) + "%)";
    }

    setInterval(slideImages, 3000);

});