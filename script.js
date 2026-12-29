
/* =================================
   FLEXY DEVELOPMENT
   JAVASCRIPT
================================= */

// 1. PAGE LOADED MESSAGE

console.log("Flexy Development Website Loaded!");

// 2. NAVIGATION ACTIVE EFFECT

const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.forEach(item => {
            item.style.color = "#c5cec8";
        });

        link.style.color = "#70ff9b";

    });

});


// 3. SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
    ".hero, section, .card"
);

revealElements.forEach(element => {
    element.style.opacity = "0";
    element.style.transform = "translateY(20px)";
    element.style.transition = "opacity 0.7s ease, transform 0.7s ease";
});

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.1
});

revealElements.forEach(element => {
    observer.observe(element);
});


// 4. BUTTON CLICK EFFECT

const buttons = document.querySelectorAll(".btn");

buttons.forEach(button => {

    button.addEventListener("click", () => {

        button.style.transform = "scale(0.96)";

        setTimeout(() => {
            button.style.transform = "";
        }, 150);

    });

});


// 5. BACK TO TOP BUTTON

const topButton = document.createElement("button");

topButton.innerHTML = "↑";

topButton.id = "backToTop";

topButton.style.cssText = `
    position: fixed;
    bottom: 25px;
    right: 20px;
    width: 45px;
    height: 45px;
    border: none;
    border-radius: 50%;
    background: #70ff9b;
    color: #080d0b;
    font-size: 25px;
    font-weight: bold;
    cursor: pointer;
    display: none;
    z-index: 999;
    box-shadow: 0 0 15px #70ff9b55;
`;

document.body.appendChild(topButton);

window.addEventListener("scroll", () => {

    topButton.style.display =
        window.scrollY > 300 ? "block" : "none";

});

topButton.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// 6. FOOTER YEAR UPDATE

const footer = document.querySelector("footer");

if (footer) {

    const year = new Date().getFullYear();

    footer.innerHTML = footer.innerHTML.replace(
        "2026",
        year
    );

}


// 7. WEBSITE READY

console.log("All Flexy features initialized! 🚀");
// FLEXy APP POPUP SYSTEM

const appPopup = document.getElementById("appPopup");
const closePopup = document.getElementById("closePopup");
const popupIcon = document.getElementById("popupIcon");
const popupTitle = document.getElementById("popupTitle");
const popupDescription = document.getElementById("popupDescription");
const downloadButton = document.getElementById("downloadButton");

document.querySelectorAll(".card").forEach(card => {
    const button = card.querySelector(".btn");

    if (!button) return;

    button.addEventListener("click", function(event) {
        event.preventDefault();

        const icon = card.querySelector(".emoji");
        const title = card.querySelector("h3");
        const description = card.querySelector("p");

        popupIcon.textContent = icon ? icon.textContent : "📱";
        popupTitle.textContent = title ? title.textContent : "Flexy App";
        popupDescription.textContent = description
            ? description.textContent
            : "Explore this Flexy application.";

    downloadButton.textContent = "Download APK";
downloadButton.href = "downloads/flexy-ai.apk";
downloadButton.setAttribute("download", "Flexy-AI.apk");

        appPopup.classList.add("active");
        document.body.style.overflow = "hidden";
    });
});

function closeAppPopup() {
    appPopup.classList.remove("active");
    document.body.style.overflow = "";
}

closePopup.addEventListener("click", closeAppPopup);

appPopup.addEventListener("click", function(event) {
    if (event.target === appPopup) {
        closeAppPopup();
    }
});

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeAppPopup();
    }
});// FLEXY LOADING SCREEN

window.addEventListener("load", function() {
    setTimeout(function() {
        const loader = document.getElementById("loaderScreen");

        if (loader) {
            loader.classList.add("hide");
        }
    }, 2200);
});