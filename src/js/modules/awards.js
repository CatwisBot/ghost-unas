export function initAwardsDots() {
    var awardsSection = document.querySelector('[data-awards-section]');
    var awardsDotsLayer = awardsSection ? awardsSection.querySelector('[data-awards-dots]') : null;
    if (awardsSection && awardsDotsLayer) {
        var awardDots = [];
        var dotCount = window.innerWidth <= 768 ? 36 : 56;
        var isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        var awardDotsSpeedMultiplier = 1.8;
        var awardDotsReboundBuffer = 28;
        var lastAwardFrameTime = 0;
        var cachedBounds = { width: 0, height: 0 };
        var isAwardsVisible = false;
        var awardsAnimFrameId = null;

        function random(min, max) {
            return Math.random() * (max - min) + min;
        }

        function createAwardDots() {
            var bounds = awardsDotsLayer.getBoundingClientRect();
            cachedBounds = { width: bounds.width, height: bounds.height };
            awardsDotsLayer.innerHTML = '';
            awardDots = [];
            lastAwardFrameTime = 0;

            for (var i = 0; i < dotCount; i += 1) {
                var dot = document.createElement('span');
                var size = random(2, 5.8);
                var x = random(0, Math.max(cachedBounds.width - size, 1));
                var y = random(0, Math.max(cachedBounds.height - size, 1));
                var vx = random(-0.4, 0.4);
                var vy = random(-0.34, 0.34);

                dot.style.position = 'absolute';
                dot.style.borderRadius = '999px';
                dot.style.background = 'rgba(255, 255, 255, 0.85)';
                dot.style.boxShadow = '0 0 10px rgba(255, 255, 255, 0.45)';
                dot.style.width = size + 'px';
                dot.style.height = size + 'px';
                dot.style.transform = 'translate(' + x + 'px,' + y + 'px)';

                awardsDotsLayer.appendChild(dot);

                awardDots.push({
                    el: dot,
                    x: x,
                    y: y,
                    vx: vx,
                    vy: vy,
                    size: size,
                    phase: random(0, Math.PI * 2),
                    blinkSpeed: random(0.0016, 0.0036)
                });
            }
        }

        function animateAwardDots(frameTime) {
            if (!isAwardsVisible) return;
            
            var now = typeof frameTime === 'number' ? frameTime : performance.now();
            if (!lastAwardFrameTime) {
                lastAwardFrameTime = now;
            }

            var deltaMs = now - lastAwardFrameTime;
            lastAwardFrameTime = now;
            if (!Number.isFinite(deltaMs) || deltaMs <= 0) {
                deltaMs = 16.67;
            }
            if (deltaMs > 50) {
                deltaMs = 50;
            }

            var frameScale = (deltaMs / 16.67) * awardDotsSpeedMultiplier;

            for (var i = 0; i < awardDots.length; i += 1) {
                var dot = awardDots[i];

                dot.x += dot.vx * frameScale;
                dot.y += dot.vy * frameScale;

                if (dot.x <= -(dot.size + awardDotsReboundBuffer) || dot.x >= cachedBounds.width + awardDotsReboundBuffer) {
                    dot.vx *= -1;
                }

                if (dot.y <= -(dot.size + awardDotsReboundBuffer) || dot.y >= cachedBounds.height + awardDotsReboundBuffer) {
                    dot.vy *= -1;
                }

                var opacity = 0.2 + (Math.sin(now * dot.blinkSpeed + dot.phase) + 1) * 0.4;
                dot.el.style.opacity = opacity.toFixed(3);
                dot.el.style.transform = 'translate(' + dot.x.toFixed(2) + 'px,' + dot.y.toFixed(2) + 'px)';
            }

            awardsAnimFrameId = window.requestAnimationFrame(animateAwardDots);
        }

        createAwardDots();

        if (!isReducedMotion) {
            var awardsObserver = new IntersectionObserver(function(entries) {
                entries.forEach(function(entry) {
                    isAwardsVisible = entry.isIntersecting;
                    if (isAwardsVisible) {
                        lastAwardFrameTime = 0;
                        if (awardsAnimFrameId) window.cancelAnimationFrame(awardsAnimFrameId);
                        awardsAnimFrameId = window.requestAnimationFrame(animateAwardDots);
                    } else {
                        if (awardsAnimFrameId) {
                            window.cancelAnimationFrame(awardsAnimFrameId);
                            awardsAnimFrameId = null;
                        }
                    }
                });
            }, { rootMargin: '200px' });
            
            awardsObserver.observe(awardsSection);
        }

        window.addEventListener('resize', function () {
            dotCount = window.innerWidth <= 768 ? 36 : 56;
            createAwardDots();
        });
    }
}
