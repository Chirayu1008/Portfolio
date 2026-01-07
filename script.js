/* Theme Toggle */
const toggle = document.getElementById('themeToggle');
toggle.addEventListener('click', () => {
    const html = document.documentElement;
    const current = html.getAttribute('data-theme') || 'dark';
    html.setAttribute('data-theme', current === 'dark' ? 'light' : 'dark');
});

/* Reveal on Scroll */
const revealEls = document.querySelectorAll('.reveal');
const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
        }
    });
};
const revealObserver = new IntersectionObserver(revealCallback, { threshold: 0.3 });
revealEls.forEach(el => revealObserver.observe(el));

/* Sticky Header Shadow */
window.addEventListener('scroll', () => {
    const header = document.getElementById('navbar');
    header.classList.toggle('scrolled', window.scrollY > 50);
});

/* ====== TYPEWRITER ====== */
const words = ["Frontend Developer", "Backend Developer", "Full-Stack Developer", "Java Developer", "AWS Cloud Practitioner"];
const typeEl   = document.getElementById('typeText');
const speed    = { type: 100, back: 50, pause: 1500 };
let wordIndex  = 0;
let charIndex  = 0;
let forward    = true;

function typeWriter(){
    if (forward){
        typeEl.textContent = words[wordIndex].slice(0, ++charIndex);
        if (charIndex === words[wordIndex].length){
        forward = false;
        setTimeout(typeWriter, speed.pause);
        return;
        }
    } else {
        typeEl.textContent = words[wordIndex].slice(0, --charIndex);
        if (charIndex === 0){
        forward = true;
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(typeWriter, speed.pause / 2);
        return;
        }
    }
    setTimeout(typeWriter, forward ? speed.type : speed.back);
}
typeWriter();   // start on load

/* Dynamic Year */
document.getElementById('year').textContent = new Date().getFullYear();

