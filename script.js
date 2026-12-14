// star spin effect
document.querySelectorAll(".linkout:not(.wip)").forEach(linkout => {
    const star = linkout.querySelector(".star");
    if (!star) return;

    let angle = 0, speed = 0, target = 0, raf;

    const spin = () => {
        speed += (target - speed) * 0.1;
        star.style.rotate = (angle += speed) + "deg";
        raf = speed > 0.01 || target ? requestAnimationFrame(spin) : null;
    };

    const go = t => { target = t; raf ??= requestAnimationFrame(spin); };

    linkout.addEventListener("pointerenter", () => go(1));
    linkout.addEventListener("pointerleave", () => go(0));
});


// menu switching
const mainMenu = document.getElementById("main-menu");
const collectionsMenu = document.getElementById("collections-menu");

function switchMenu(current, next) {
    current.hidden = true;
    next.hidden = false;

    next.classList.remove("menu-enter");
    void next.offsetWidth;
    next.classList.add("menu-enter");
}

document.getElementById("collections-open").addEventListener("click", () => {
    switchMenu(mainMenu, collectionsMenu);
});

document.getElementById("collections-back").addEventListener("click", () => {
    switchMenu(collectionsMenu, mainMenu);
});