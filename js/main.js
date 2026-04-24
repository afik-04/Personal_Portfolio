(function () {
    'use strict';

    const prefersReducedMotion = window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /**
     * Reveal elements on scroll using IntersectionObserver.
     * Elements with the `.reveal` class fade up when entering the viewport.
     */
    function initScrollReveal() {
        const revealables = document.querySelectorAll('.reveal');
        if (!revealables.length) return;

        if (prefersReducedMotion || !('IntersectionObserver' in window)) {
            revealables.forEach((el) => el.classList.add('is-visible'));
            return;
        }

        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
        );

        revealables.forEach((el) => observer.observe(el));
    }

    /**
     * Minimal contact-form validation with friendly feedback.
     * Relies on native constraints and a lightweight success message.
     */
    function initContactForm() {
        const form = document.querySelector('form.form');
        if (!form) return;

        form.setAttribute('novalidate', 'novalidate');

        form.addEventListener('submit', (event) => {
            if (!form.checkValidity()) {
                event.preventDefault();
                const firstInvalid = form.querySelector(':invalid');
                if (firstInvalid && typeof firstInvalid.focus === 'function') {
                    firstInvalid.focus();
                }
                return;
            }

            event.preventDefault();

            const status = document.createElement('p');
            status.setAttribute('role', 'status');
            status.textContent = 'Thanks! Your message has been sent.';
            status.style.marginTop = '10px';
            status.style.color = '#b2e3fd';

            form.replaceChildren(status);
        });
    }

    /**
     * Update the footer year so it never goes stale.
     */
    function initCurrentYear() {
        const target = document.querySelector('[data-current-year]');
        if (target) {
            target.textContent = String(new Date().getFullYear());
        }
    }

    function init() {
        initScrollReveal();
        initContactForm();
        initCurrentYear();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
