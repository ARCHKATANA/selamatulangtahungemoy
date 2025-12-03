setTimeout(()=>{document.getElementById("opening").style.display="none";},3500);

// PETALS
const petalsContainer=document.getElementById("petalsContainer");
for(let i=0;i<35;i++){
  let petal=document.createElement("div");
  petal.className="petal";
  petal.style.left=Math.random()*100+"%";
  petal.style.animationDuration=(6+Math.random()*6)+"s";
  petal.style.animationDelay=Math.random()*5+"s";
  petal.style.transform="scale("+(0.6+Math.random()*0.7)+")";
  petalsContainer.appendChild(petal);
}

// LOVE LETTER TYPEWRITER
const letterTextContent=`Sayang, terima kasih sudah hadir dalam hidupku. Kamu membuat dunia ini lebih indah. Selamat ulang tahun cintaku ❤️ Semoga semua kebahagiaan selalu menyertai hari-harimu.`;
let idx=0;
function openLetter(){document.getElementById("letterModal").style.display="flex"; idx=0; document.getElementById("letterText").textContent=""; typeLetter();}
function closeLetter(){document.getElementById("letterModal").style.display="none";}
function typeLetter(){if(idx<letterTextContent.length){document.getElementById("letterText").textContent+=letterTextContent.charAt(idx); idx++; setTimeout(typeLetter,30);}}

// FIREWORKS CANVAS
const canvas = document.getElementById('fireworksCanvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

function random(min,max){return Math.random()*(max-min)+min;}

function createFirework(x,y){
    for(let i=0;i<40;i++){
        particles.push({
            x: x,
            y: y,
            vx: random(-3,3),
            vy: random(-5,-1),
            alpha:1,
            color:`hsl(${random(0,360)},100%,75%)`,
            size:2+Math.random()*2
        });
    }
}

function animate(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    for(let i=particles.length-1;i>=0;i--){
        let p=particles[i];
        p.x+=p.vx;
        p.y+=p.vy;
        p.vy+=0.05; // gravity
        p.alpha-=0.01;
        if(p.alpha<=0){particles.splice(i,1); continue;}
        ctx.globalAlpha=p.alpha;
        ctx.fillStyle=p.color;
        ctx.beginPath();
        ctx.arc(p.x,p.y,p.size,0,Math.PI*2);
        ctx.fill();
    }
    requestAnimationFrame(animate);
}
animate();

document.body.addEventListener('click', e=>{
    createFirework(e.clientX,e.clientY);
});

// ADJUST CANVAS SIZE ON RESIZE
window.addEventListener('resize',()=>{
    canvas.width=window.innerWidth;
    canvas.height=window.innerHeight;
});