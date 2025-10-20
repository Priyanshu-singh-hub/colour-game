
const colorGame = (() => {
    const colors = ["red", "green", "blue", "yellow", "orange", "purple", "pink", "cyan"];
    let target = "", score = 0;

    function startColorGame() {
        score = 0;
        document.getElementById("colorScore").textContent = score;
        generateColors();
    }

    function generateColors() {
        const grid = document.querySelector(".color-grid");
        grid.innerHTML = "";
        target = colors[Math.floor(Math.random() * colors.length)];
        document.getElementById("targetColor").textContent = target.charAt(0).toUpperCase() + target.slice(1);

        const shuffled = [...colors].sort(() => 0.5 - Math.random());
        shuffled.forEach(c => {
            const box = document.createElement("div");
            box.className = "color-box";
            box.style.background = c;
            box.onclick = () => checkColor(c);
            grid.appendChild(box);
        });
    }

    function checkColor(selected) {
        if (selected === target) {
            score++;
            document.getElementById("colorScore").textContent = score;
            launchConfetti();
        }
        generateColors();
    }

    return { startColorGame };
})();


const canvas = document.getElementById('confetti');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth; canvas.height = window.innerHeight;
let confettis = [];

function launchConfetti() {
    for (let i = 0; i < 100; i++) {
        confettis.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - 50,
            r: Math.random() * 6 + 4,
            d: Math.random() * 20 + 10,
            color: `hsl(${Math.random() * 360},70%,60%)`,
            tilt: Math.random() * 10 - 10,
            tiltAngleIncrement: Math.random() * 0.07 + 0.05,
            tiltAngle: 0
        });
    }
    requestAnimationFrame(drawConfetti);
}

function drawConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    confettis.forEach((c, i) => {
        c.tiltAngle += c.tiltAngleIncrement;
        c.y += (Math.cos(c.d) + 3 + c.r / 2) / 2;
        c.x += Math.sin(c.tiltAngle);
        c.tilt = Math.sin(c.tiltAngle) * 15;
        ctx.beginPath();
        ctx.lineWidth = c.r / 2;
        ctx.strokeStyle = c.color;
        ctx.moveTo(c.x + c.tilt + c.r / 2, c.y);
        ctx.lineTo(c.x + c.tilt, c.y + c.tilt + 5);
        ctx.stroke();
        if (c.y > canvas.height) confettis.splice(i, 1);
    });
    if (confettis.length > 0) requestAnimationFrame(drawConfetti);
}
