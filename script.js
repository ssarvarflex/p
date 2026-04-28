const html = document.documentElement;
let dark = false;

function updateThemeUI() {
    html.setAttribute('data-theme', dark ? 'dark' : 'light');

    const mainKnob = document.getElementById('knob');
    if (mainKnob) mainKnob.textContent = dark ? '' : '';

    for (let i = 1; i <= 5; i++) {
        const mk = document.getElementById('mini' + i);
        const lbl = document.getElementById('themeLabel' + i);
        if (mk) mk.textContent = dark ? '' : '';
        if (lbl) lbl.textContent = dark ? 'dark mode' : 'light mode';
    }
}

function toggleTheme() {
    dark = !dark;
    updateThemeUI();
}

document.getElementById('themeBtn').addEventListener('click', toggleTheme);

updateThemeUI();

const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
const sections = document.querySelectorAll('section[id]');
const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            navLinks.forEach(l => l.classList.remove('active'));
            const a = document.querySelector(`.nav-link[href="#${e.target.id}"]`);
            if (a) a.classList.add('active');
        }
    });
}, { threshold: 0.3 });
sections.forEach(s => obs.observe(s));

const revealObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.style.opacity = '1';
            e.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.pcard, .lc, .bi, .skc, .clink').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity .5s ease, transform .5s ease';
    revealObs.observe(el);
});