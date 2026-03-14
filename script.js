

let index = 0;
const slides = document.querySelector(".slides");
const totalSlides = document.querySelectorAll(".slide").length;

document.querySelector(".next").onclick = () => {
index++;
if(index >= totalSlides){
index = 0;
}
updateSlide();
};

document.querySelector(".prev").onclick = () => {
index--;
if(index < 0){
index = totalSlides - 1;
}
updateSlide();
};

function updateSlide(){
slides.style.transform = `translateX(-${index * 100}%)`;
}
