const sliders=document.querySelectorAll('.hero-slide');
const nextBtn=document.getElementById('nextSlide');
const prevBtn=document.getElementById('preSlide');

let currentSlide=0;

function showSlide(index){
    sliders.forEach(function(slide, i){
        slide.classList.remove("active");
    });

    sliders[index].classList.add("active");

    currentSlide=index;
}

function nextSlide(){
    let next= (currentSlide +1) % sliders.length;
    showSlide(next);
}

function prevSlide(){
    let prev=(currentSlide-1 + sliders.length) % sliders.length;
    showSlide(prev);
}

nextBtn.addEventListener("click", nextSlide);
prevBtn.addEventListener("click", prevSlide);

setInterval(nextSlide, 5000);