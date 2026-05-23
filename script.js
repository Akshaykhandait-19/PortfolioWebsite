console.log("Portfolio Website Loaded");


// Welcome popup

window.onload = function () {

    alert("Welcome To My Portfolio Website!");

};


// Navbar color change on scroll

window.addEventListener("scroll", function () {

    const header = document.querySelector("header");

    if (window.scrollY > 50) {

        header.style.backgroundColor = "#020617";

    } else {

        header.style.backgroundColor = "#111827";
    }
});


// Hero text animation

const heroText = document.querySelector(".hero h2");

heroText.addEventListener("mouseenter", function () {

    heroText.style.color = "cyan";
    heroText.style.transform = "scale(1.1)";
});

heroText.addEventListener("mouseleave", function () {

    heroText.style.color = "white";
    heroText.style.transform = "scale(1)";
});


// Smooth transition

heroText.style.transition = "0.3s";