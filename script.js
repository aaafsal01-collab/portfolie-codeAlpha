// Typing effect
const typingText = document.querySelector(".typing");
const words = ["Cybersecurity Student", "Web Developer", "UI/UX Enthusiast", "Tech Innovator"];
let i = 0, j = 0, deleting = false;

function type() {
  typingText.textContent = words[i].slice(0, j);
  if (!deleting && j < words[i].length) { j++; setTimeout(type, 150); }
  else if (deleting && j > 0) { j--; setTimeout(type, 80); }
  else { deleting = !deleting; if (!deleting) i = (i + 1) % words.length; setTimeout(type, 700); }
}
type();

// Dark mode toggle
document.getElementById("theme-toggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

// Back to top
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  backToTop.style.display = window.scrollY > 300 ? "block" : "none";
});
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Contact form
const form = document.getElementById("contactForm");
form.addEventListener("submit", e => {
  e.preventDefault();
  document.getElementById("formMsg").textContent = "✅ Message sent!";
  form.reset();
});

// Particles background
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];
for (let i=0;i<120;i++) {
  particles.push({
    x: Math.random()*canvas.width,
    y: Math.random()*canvas.height,
    r: Math.random()*2+1,
    dx: (Math.random()-0.5),
    dy: (Math.random()-0.5)
  });
}

function draw() {
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle = "#0ff";
  particles.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
    ctx.fill();
    p.x+=p.dx; p.y+=p.dy;
    if(p.x<0||p.x>canvas.width) p.dx*=-1;
    if(p.y<0||p.y>canvas.height) p.dy*=-1;
  });
  requestAnimationFrame(draw);
}
draw();

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
