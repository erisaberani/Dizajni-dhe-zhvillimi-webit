const sliders=document.querySelectorAll('.hero-slide');
const nextBtn=document.getElementById('nextSlide');
const prevBtn=document.getElementById('preSlide');
const dots=document.querySelectorAll(".dot");

let currentSlide=0;

function showSlide(index){
    sliders.forEach(function(slide, i){
        slide.classList.remove("active");
    });

    sliders[index].classList.add("active");

    dots.forEach(function(dot){
        dot.classList.remove("active");

     });

     dots[index].classList.add("active");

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

if(nextBtn){
    nextBtn.addEventListener("click", nextSlide);
}
if(prevBtn){
    prevBtn.addEventListener("click", prevSlide);
}



dots.forEach(function(dot,index) {
    dot.addEventListener("click" , function(){
        showSlide(index);
    });

});


setInterval(nextSlide, 5000);
