// Stars
const starsContainer = document.querySelector(".stars-container");
for(let i=0; i<120; i++){
    const star = document.createElement("div");
    star.classList.add("star");
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.width = star.style.height = Math.random() * 2 + 1 + "px";
    star.style.animationDuration = (Math.random() * 3 + 2) + "s";
    starsContainer.appendChild(star);
}

// Shooting Stars
const shootingContainer = document.querySelector(".shooting-stars-container");
function createShootingStar(){
    const star = document.createElement("div");
    star.classList.add("shooting-star");
    star.style.left = Math.random()*80 + "%";
    star.style.top = Math.random()*50 + "%";
    star.style.animationDuration = (Math.random()*1 + 0.8) + "s";
    shootingContainer.appendChild(star);
    setTimeout(()=>{ star.remove(); }, 1200);
}
// Random shooting stars
setInterval(createShootingStar, 2000);
