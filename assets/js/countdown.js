// -----------------------------
// Candle Click Blow Effect
// -----------------------------
const candles = document.querySelectorAll(".candle");
candles.forEach(candle => {
    candle.addEventListener("click", ()=> {
        candle.classList.add("blown");
        createCandleSparkle(candle);
    });
});

function createCandleSparkle(candle){
    const sparkle = document.createElement("div");
    sparkle.classList.add("candle-sparkle");
    candle.appendChild(sparkle);
    setTimeout(()=>{ sparkle.remove(); }, 800);
}

// -----------------------------
// Confetti Animation
// -----------------------------
const confettiCanvas = document.createElement("canvas");
document.body.appendChild(confettiCanvas);
confettiCanvas.id = "confetti";
confettiCanvas.style.position = "fixed";
confettiCanvas.style.top = "0";
confettiCanvas.style.left = "0";
confettiCanvas.style.pointerEvents = "none";
confettiCanvas.style.zIndex = "9999";

const ctx = confettiCanvas.getContext("2d");
confettiCanvas.width = window.innerWidth;
confettiCanvas.height = window.innerHeight;

window.addEventListener("resize", ()=>{
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
});

const confettiPieces = [];
const confettiCount = 150;

for(let i=0; i<confettiCount; i++){
    confettiPieces.push({
        x: Math.random()*confettiCanvas.width,
        y: Math.random()*confettiCanvas.height,
        r: Math.random()*6 + 4,
        d: Math.random()*confettiCanvas.height,
        color: `hsl(${Math.random()*360}, 70%, 60%)`,
        tilt: Math.random()*10 - 10
    });
}

function drawConfetti() {
    ctx.clearRect(0,0,confettiCanvas.width, confettiCanvas.height);
    confettiPieces.forEach(p => {
        ctx.beginPath();
        ctx.lineWidth = p.r;
        ctx.strokeStyle = p.color;
        ctx.moveTo(p.x + p.tilt + p.r/2, p.y);
        ctx.lineTo(p.x + p.tilt, p.y + p.r);
        ctx.stroke();

        p.y += 2;
        if(p.y > confettiCanvas.height){
            p.y = -10;
            p.x = Math.random()*confettiCanvas.width;
        }
    });
    requestAnimationFrame(drawConfetti);
}

// Launch confetti manually
function launchConfetti(){
    drawConfetti();
}

// Optional: trigger confetti on candle blow
candles.forEach(candle => {
    candle.addEventListener("click", launchConfetti);
});
