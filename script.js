document.addEventListener('DOMContentLoaded', (event) => {
    // Código existente do IntersectionObserver
    // Incluímos a classe '.example' no seletor para que o efeito seja aplicado a eles também.
    const sections = document.querySelectorAll('.content-section .container, .cta .container, .example');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });
    
    // Novo código para o efeito Parallax
    const hero = document.querySelector('.hero');
    window.addEventListener('scroll', () => {
        const scrollPosition = window.pageYOffset;
        hero.style.backgroundPositionY = `${scrollPosition * 0.5}px`;
    });
});