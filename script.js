
// STEP 1: Typing Animation

const heroTitle = document.querySelector("#home h1");

if (heroTitle) {
    const text = "Hello, I'm Alie Meseret";

    heroTitle.textContent = "";

    let index = 0;

    const typingEffect = setInterval(function () {
        heroTitle.textContent += text[index];

        index++;

        if (index >= text.length) {
            clearInterval(typingEffect);
        }
    }, 100);
}


// STEP 2: Scroll Reveal Animation

const animatedElements = document.querySelectorAll(
    "#about, #education, #skills, #projects, #contact, " +
    ".skill-card, .project-card, .education-card"
);

animatedElements.forEach(function (element) {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver(
    function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.15
    }
);

animatedElements.forEach(function (element) {
    observer.observe(element);
});
