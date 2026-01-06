const heartsContainer = document.querySelector(".hearts-container");

function createHeart() {
  const heart = document.createElement("span");
  heart.innerHTML = "💖";

  const size = Math.random() * 20 + 15; // size
  const left = Math.random() * 100; // position
  const duration = Math.random() * 4 + 6; // speed

  heart.style.position = "absolute";
  heart.style.left = left + "vw";
  heart.style.bottom = "-30px";
  heart.style.fontSize = size + "px";
  heart.style.animationDuration = duration + "s";
  heart.style.opacity = Math.random() * 0.5 + 0.5;

  heart.classList.add("floating-heart");

  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, duration * 1000);
}

// generate hearts continuously
setInterval(createHeart, 350);
