// --- 🎡 رسم العجلة بـ Canvas بالخط البناتي (El Messiri) ---
const canvas = document.getElementById('wheelCanvas');
const ctx = canvas.getContext('2d');

const items = [
    { text: "🫂 حضن", color: "#ff758c" },
    { text: "💐 ورود", color: "#b5179e" },
    { text: "🚗 فسحة", color: "#7209b7" },
    { text: "💌 رسالة", color: "#ff4d6d" },
    { text: "🍕 أكلة", color: "#ff8fa3" },
    { text: "💋 بوسة", color: "#9d4edd" }
];

const numSlices = items.length;
const sliceAngle = (2 * Math.PI) / numSlices;

function drawWheel() {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = canvas.width / 2;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < numSlices; i++) {
        const startAngle = i * sliceAngle - Math.PI / 2;
        const endAngle = startAngle + sliceAngle;

        // 1. رسم القطاع
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, startAngle, endAngle);
        ctx.closePath();
        ctx.fillStyle = items[i].color;
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = "rgba(255, 255, 255, 0.25)";
        ctx.stroke();

        // 2. كتابة النص بالخط البناتي الناعم (El Messiri)
        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(startAngle + sliceAngle / 2);
        ctx.textAlign = "right";
        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 15px 'El Messiri', sans-serif";
        ctx.shadowColor = "rgba(0, 0, 0, 0.6)";
        ctx.shadowBlur = 4;
        ctx.fillText(items[i].text, radius - 20, 5);
        ctx.restore();
    }
}

// إعادة الرسم فور تحميل الخط الجديد
document.fonts.ready.then(() => {
    drawWheel();
});
drawWheel();

// --- 🕹️ ميكانيكية دوران العجلة ---
let currentRotation = 0;

function spinWheel() {
    const resultPop = document.getElementById('wheelResult');
    const spinBtn = document.getElementById('spinBtn');

    spinBtn.disabled = true;
    resultPop.textContent = "";

    const randomDegree = Math.floor(Math.random() * 360) + 1800;
    currentRotation += randomDegree;

    canvas.style.transform = `rotate(${currentRotation}deg)`;

    setTimeout(() => {
        const actualDegree = currentRotation % 360;
        const index = Math.floor((360 - actualDegree) / 60) % numSlices;
        
        resultPop.textContent = `مبروك يا أماني! طلعلك: ${items[index].text}`;
        spinBtn.disabled = false;

        createHeartsConfetti();
    }, 4000);
}

// --- 🫧 لعبة الفقاعات ---
const bubblesOverlay = document.getElementById('bubblesOverlay');

for (let i = 0; i < 36; i++) {
    const bubble = document.createElement('div');
    bubble.classList.add('bubble');
    
    bubble.addEventListener('touchstart', popBubble);
    bubble.addEventListener('click', popBubble);
    
    bubblesOverlay.appendChild(bubble);
}

function popBubble(e) {
    e.target.classList.add('popped');
}

// --- 🖼️ Lightbox الصور ---
function openLightbox(frame) {
    const imgSrc = frame.querySelector('img').src;
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');

    lightboxImg.src = imgSrc;
    lightbox.classList.add('active');
}

function closeLightbox() {
    document.getElementById('lightbox').classList.remove('active');
}

// --- 💕 تأثير القلوب عند الفوز ---
function createHeartsConfetti() {
    for (let i = 0; i < 25; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = '💖';
        heart.style.position = 'fixed';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.top = '-20px';
        heart.style.fontSize = Math.random() * 18 + 14 + 'px';
        heart.style.zIndex = '9999';
        heart.style.transition = 'transform 3s ease, opacity 3s ease';

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.style.transform = `translateY(100vh) rotate(${Math.random() * 360}deg)`;
            heart.style.opacity = '0';
        }, 50);

        setTimeout(() => heart.remove(), 3000);
    }
}