export function initDynamicMarquees() {
    var marquees = document.querySelectorAll('[data-dynamic-marquee]');
    marquees.forEach(function (marquee) {
        var items = Array.from(marquee.children);
        if (items.length === 0) return;

        // Clone all items once for seamless looping
        items.forEach(function (item) {
            var clone = item.cloneNode(true);
            // Ensure we don't duplicate IDs or leave unwanted roles
            if (clone.id) clone.removeAttribute('id');
            clone.setAttribute('aria-hidden', 'true');
            marquee.appendChild(clone);
        });

        // Calculate duration based on original width and specified speed
        // Speed = pixels per second (fallback to 80 if not defined)
        var speed = parseFloat(marquee.getAttribute('data-marquee-speed')) || 80;
        
        // Function to update the animation duration
        function updateDuration() {
            // Total distance for transform translateX(-50%) is half the new scroll width
            // But the scrollWidth of original items is essentially half the total scrollWidth
            var distance = marquee.scrollWidth / 2;
            var duration = distance / speed;
            marquee.style.animationDuration = duration + 's';
        }

        // Allow DOM layout to complete before measuring
        window.requestAnimationFrame(updateDuration);
        
        // Adjust speeds when window resizes
        window.addEventListener('resize', function() {
            window.requestAnimationFrame(updateDuration);
        });
    });
}
