/* ===== Navbar Scroll Effect ===== */
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', ()=>{
    if(window.scrollY>50) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
});

/* ===== Intersection Observer for Sections ===== */
const sections = document.querySelectorAll('section');
const observer = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting) entry.target.classList.add('visible');
    });
},{threshold:0.2});
sections.forEach(section=>observer.observe(section));

/* ===== Testimonial Slider Drag ===== */
const slider=document.querySelector('.testimonial-slider');
let isDown=false,startX,scrollLeft;
slider.addEventListener('mousedown',e=>{
    isDown=true;
    startX=e.pageX-slider.offsetLeft;
    scrollLeft=slider.scrollLeft;
});
slider.addEventListener('mouseleave',()=>isDown=false);
slider.addEventListener('mouseup',()=>isDown=false);
slider.addEventListener('mousemove',e=>{
    if(!isDown) return;
    e.preventDefault();
    const x=e.pageX-slider.offsetLeft;
    const walk=(x-startX)*2;
    slider.scrollLeft=scrollLeft-walk;
});

/* ===== Hero Floating Particles ===== */
const canvas=document.getElementById('hero-canvas');
const ctx=canvas.getContext('2d');
canvas.width=window.innerWidth;
canvas.height=window.innerHeight;
const particles=[];
for(let i=0;i<120;i++){
    particles.push({
        x:Math.random()*canvas.width,
        y:Math.random()*canvas.height,
        r:Math.random()*3+1,
        dx:(Math.random()-0.5)*0.5,
        dy:(Math.random()-0.5)*0.5
    });
}
function animate(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    particles.forEach(p=>{
        ctx.beginPath();
        ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
        ctx.fillStyle="rgba(255,255,255,0.4)";
        ctx.fill();
        p.x+=p.dx; p.y+=p.dy;
        if(p.x>canvas.width)p.x=0;
        if(p.x<0)p.x=canvas.width;
        if(p.y>canvas.height)p.y=0;
        if(p.y<0)p.y=canvas.height;
    });
    requestAnimationFrame(animate);

/* ===== Smooth Scroll with Easing ===== */
const navLinks = document.querySelectorAll('.nav-links a');
const navbarHeight = document.querySelector('.navbar').offsetHeight;

function smoothScroll(target, duration = 1000) {
    const start = window.scrollY;
    const end = target.getBoundingClientRect().top - navbarHeight + 10; // offset
    let startTime = null;

    function ease(t) {
        // easeInOutCubic
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function animation(currentTime) {
        if (!startTime) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const progress = Math.min(timeElapsed / duration, 1);
        const run = start + end * ease(progress);
        window.scrollTo(0, run);
        if (timeElapsed < duration) requestAnimationFrame(animation);
    }
    requestAnimationFrame(animation);
}

navLinks.forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const targetID = link.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetID);
        smoothScroll(targetSection, 1200); // 1200ms smooth animation
    });
});

}
animate();
window.addEventListener('resize',()=>{
    canvas.width=window.innerWidth;
    canvas.height=window.innerHeight;
});
