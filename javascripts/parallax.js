document.addEventListener("mousemove", parallax);

function parallax(e) {
    const cordCutout = document.querySelector('.cord_cutout');
    const creamLogo = document.querySelector('.cream_logo');

    const xCordCutout = (window.innerWidth - e.pageX) / 25;
    const yCordCutout = (window.innerHeight - e.pageY) / 25;

    const xCreamLogo = (window.innerWidth - e.pageX) / 25;
    const yCreamLogo = (window.innerHeight - e.pageY) / 25;

    cordCutout.style.transform = `translateX(${xCordCutout}px) translateY(${yCordCutout}px)`;
    creamLogo.style.transform = `translateX(${xCreamLogo}px) translateY(${yCreamLogo}px)`;
}