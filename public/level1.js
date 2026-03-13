const pointer = document.getElementById("pointer");

let pointerBob = true;

setInterval(() => {
    if (pointerBob) {
        pointer.style.top = "2vh";
    } else {
        pointer.style.top = "0";
    }
    pointerBob = !pointerBob;
}, 1000);