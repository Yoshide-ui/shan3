let highestZ = 1;

function openWindow(id){

    const win =
    document.getElementById(id);

    win.style.display = "block";

    highestZ++;

    win.style.zIndex = highestZ;
}

function closeWindow(id){

    document
    .getElementById(id)
    .style.display = "none";
}

function minimizeWindow(id){

    const win =
    document.getElementById(id);

    const content =
    win.querySelector(".content");

    if(content.style.display === "none"){

        content.style.display = "block";

    }else{

        content.style.display = "none";
    }
}

document
.querySelectorAll(".window")
.forEach(windowEl=>{

    const titleBar =
    windowEl.querySelector(".title-bar");

    let dragging = false;

    let offsetX = 0;
    let offsetY = 0;

    titleBar.addEventListener(
        "mousedown",
        e=>{

        dragging = true;

        highestZ++;

        windowEl.style.zIndex =
        highestZ;

        offsetX =
        e.clientX -
        windowEl.offsetLeft;

        offsetY =
        e.clientY -
        windowEl.offsetTop;
    });

    document.addEventListener(
        "mousemove",
        e=>{

        if(!dragging) return;

        windowEl.style.left =
        (e.clientX-offsetX) + "px";

        windowEl.style.top =
        (e.clientY-offsetY) + "px";
    });

    document.addEventListener(
        "mouseup",
        ()=>{

        dragging = false;
    });

});

const isMobile = window.innerWidth <= 768;

document
.querySelectorAll(".window")
.forEach(windowEl=>{

    const titleBar =
    windowEl.querySelector(".title-bar");

    let dragging = false;
    let offsetX = 0;
    let offsetY = 0;

    if(!isMobile){

        titleBar.addEventListener(
            "mousedown",
            e=>{

            dragging = true;

            highestZ++;

            windowEl.style.zIndex =
            highestZ;

            offsetX =
            e.clientX -
            windowEl.offsetLeft;

            offsetY =
            e.clientY -
            windowEl.offsetTop;
        });

        document.addEventListener(
            "mousemove",
            e=>{

            if(!dragging) return;

            windowEl.style.left =
            (e.clientX-offsetX) + "px";

            windowEl.style.top =
            (e.clientY-offsetY) + "px";
        });

        document.addEventListener(
            "mouseup",
            ()=>{

            dragging = false;
        });
    }

});

/* =========================
   LIGHTBOX SYSTEM
========================= */

function openLightbox(src){
    const box = document.getElementById("lightbox");
    const img = document.getElementById("lightbox-img");

    img.src = src;
    box.classList.add("show");
}

function closeLightbox(e){

    // if clicking background OR close button
    if(!e || e.target.id === "lightbox" || e.target.classList.contains("lightbox-close")){

        document.getElementById("lightbox")
        .classList.remove("show");

        document.getElementById("lightbox-img")
        .src = "";
    }
}

/* auto-bind ALL gallery images */
document.addEventListener("DOMContentLoaded", () => {

    document.querySelectorAll(".art-card img")
    .forEach(img => {

        img.style.cursor = "pointer";

        img.addEventListener("click", () => {
            openLightbox(img.src);
        });

    });

});