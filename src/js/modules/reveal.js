export function initRevealAnimations() {
    var revealItems = document.querySelectorAll('[data-reveal]');
    if (revealItems.length) {
        function revealElement(element) {
            element.classList.remove('opacity-0', 'translate-y-6');
            element.classList.add('opacity-100', 'translate-y-0');
        }

        var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReducedMotion || typeof window.IntersectionObserver === 'undefined') {
            revealItems.forEach(function (item) {
                revealElement(item);
            });
        } else {
            var revealObserver = new window.IntersectionObserver(function (entries, observer) {
                entries.forEach(function (entry) {
                    if (!entry.isIntersecting) return;
                    revealElement(entry.target);
                    observer.unobserve(entry.target);
                });
            }, {
                // Trigger a bit earlier so cards reveal before they are deep in the viewport.
                threshold: 0.04,
                rootMargin: '0px 0px 12% 0px'
            });

            revealItems.forEach(function (item) {
                var delay = parseInt(item.getAttribute('data-reveal-delay') || '0', 10);
                if (!Number.isNaN(delay) && delay > 0) {
                    item.style.transitionDelay = delay + 'ms';
                }
                revealObserver.observe(item);
            });
        }
    }
}
