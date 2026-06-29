const mainHeader = document.querySelector("header");
const logoNero = document.querySelector(".logonero");
const splash = document.getElementById("splashslide");
const slides = document.querySelectorAll(".slide");
const keywords = document.querySelectorAll(".keyword");

var headerHidden = false;
var headerTransparent = true;
var oldScroll = 0;
var newScroll = 0;
var curSlide = 0;
var maxSlide = slides.length;
var curKey = 0;
var maxKey = keywords.length;

window.onscroll = function() {EvaluateScroll()};


function EvaluateScroll() {
    newScroll = document.documentElement.scrollTop;
    
    if(newScroll > oldScroll) {
        if(!headerHidden) {
            mainHeader.classList.add("nascosto");
            headerHidden = true;
        }
        oldScroll = newScroll;
    }
    else {
        if(headerHidden) {
            mainHeader.classList.remove("nascosto");
            headerHidden = false;
        }
        oldScroll = newScroll;
    }

    if(newScroll <= 1) {
        mainHeader.classList.remove("nascosto");
        headerHidden = false;
    }
    RecolorHeader();
}

function RecolorHeader() {
    var splashHeight = splash.offsetHeight;
    if(document.documentElement.scrollTop > splashHeight) {
        if(headerTransparent) {
            mainHeader.classList.add("fondobianco");
            logoNero.classList.remove("hidden");
            headerTransparent = false;
        }
    }
    else {
        if(!headerTransparent) {
            mainHeader.classList.remove("fondobianco");
            logoNero.classList.add("hidden");
            headerTransparent = true;
        }
    }
}

function ChangeSlide() {

    setTimeout(() => {
        if(curSlide < maxSlide-1) {
            slides[curSlide].classList.add("disappear");
            curSlide++;
        }
        else {
            for (let index = 0; index < slides.length; index++) {
                slides[index].classList.remove("disappear");
            }
            curSlide = 0;
        }
        ChangeSlide();
    }, 4000);
    
}

function ChangeKeyword() {
    setTimeout(() => {
        console.log(maxKey);
        if(curKey < maxKey-1) {
            keywords[curKey].classList.remove("appear");
            curKey++;
            keywords[curKey].classList.add("appear");
        }
        else {
            for (let index = 0; index < keywords.length; index++) {
                keywords[curKey].classList.remove("appear");
            }
            curKey = 0;
            keywords[curKey].classList.add("appear");
        }
            ChangeKeyword();
    }, 1500);
}



function Setup() {
    for (let index = 0; index < slides.length; index++) {

        slides[index].style.zIndex = -index;
    }
    gsap.registerPlugin(ScrollSmoother);
    document.body.style.overflow = "hidden";

    setTimeout(() => {     
        document.querySelector(".loader").style.display = "none";
        document.body.style.overflow = "auto";
    }, 2400);
    ChangeSlide();
    ChangeKeyword();
}

ScrollSmoother.create({
    smooth: 2,
    effects: true,
    smoothTouch: 0.1 
});    



const toBeFaded = Array.prototype.slice.call(document.querySelectorAll(".to-be-faded"));

toBeFaded.forEach((el) => {
    el.classList.add("loadin");
});

const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.1
};

function observerCallback(entries) {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("loaded");
        }
    });
}

const observer = new IntersectionObserver(observerCallback, observerOptions);

toBeFaded.forEach((el) => observer.observe(el));






Setup();
