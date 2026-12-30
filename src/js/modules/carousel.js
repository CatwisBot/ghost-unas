export function initCarousels() {
    // Hero banner carousel (horizontal slide)
    var carousels = document.querySelectorAll('[data-banner-carousel]');
    carousels.forEach(function (carousel) {
        var track = carousel.querySelector('[data-banner-track]');
        var slides = carousel.querySelectorAll('[data-banner-slide]');
        var prevButton = carousel.querySelector('[data-banner-prev]');
        var nextButton = carousel.querySelector('[data-banner-next]');
        if (!slides.length) return;

        var currentIndex = 0;
        var intervalMs = parseInt(carousel.getAttribute('data-carousel-interval') || '5000', 10);
        var timerId = null;
        var touchStartX = 0;
        var touchEndX = 0;
        var swipeThreshold = 50;

        function showSlide(index) {
            var safeIndex = ((index % slides.length) + slides.length) % slides.length;
            if (track) {
                track.style.transform = 'translateX(-' + (safeIndex * 100) + '%)';
            }

            currentIndex = safeIndex;
        }

        function nextSlide() {
            var nextIndex = (currentIndex + 1) % slides.length;
            showSlide(nextIndex);
        }

        function prevSlide() {
            var prevIndex = (currentIndex - 1 + slides.length) % slides.length;
            showSlide(prevIndex);
        }

        function startAuto() {
            stopAuto();
            timerId = window.setInterval(nextSlide, intervalMs);
        }

        function stopAuto() {
            if (timerId) {
                window.clearInterval(timerId);
                timerId = null;
            }
        }

        if (prevButton) {
            prevButton.addEventListener('click', function () {
                prevSlide();
                startAuto();
            });
        }

        if (nextButton) {
            nextButton.addEventListener('click', function () {
                nextSlide();
                startAuto();
            });
        }

        carousel.addEventListener('touchstart', function (event) {
            if (!event.changedTouches || !event.changedTouches.length) return;
            touchStartX = event.changedTouches[0].clientX;
        }, { passive: true });

        carousel.addEventListener('touchend', function (event) {
            if (!event.changedTouches || !event.changedTouches.length) return;
            touchEndX = event.changedTouches[0].clientX;
            var deltaX = touchEndX - touchStartX;

            if (Math.abs(deltaX) < swipeThreshold) return;

            if (deltaX < 0) {
                nextSlide();
            } else {
                prevSlide();
            }

            startAuto();
        }, { passive: true });

        showSlide(0);
        startAuto();
    });

    // News slider navigations (Supports multiple sliders in tabs)
    var newsSliders = document.querySelectorAll('.news-slider-wrapper');
    newsSliders.forEach(function (wrapper) {
        var postsSlider = wrapper.querySelector('[data-news-slider]');
        var newsPrevBtn = wrapper.querySelector('[data-news-nav="prev"]');
        var newsNextBtn = wrapper.querySelector('[data-news-nav="next"]');

        if (postsSlider && newsPrevBtn && newsNextBtn) {
            function getStep() {
                var firstCard = postsSlider.querySelector('[data-news-card]');
                if (!firstCard) return 320;
                var cardWidth = firstCard.getBoundingClientRect().width;
                var styles = window.getComputedStyle(postsSlider);
                var rawGap = styles.gap && styles.gap !== 'normal' ? styles.gap : styles.columnGap;
                var gap = parseFloat(rawGap || '0');
                if (isNaN(gap)) gap = 0;
                return cardWidth + gap;
            }

            function updateNavState() {
                var maxScroll = postsSlider.scrollWidth - postsSlider.clientWidth;
                newsPrevBtn.disabled = postsSlider.scrollLeft <= 4;
                newsNextBtn.disabled = postsSlider.scrollLeft >= maxScroll - 4;
            }

            newsPrevBtn.addEventListener('click', function () {
                postsSlider.scrollBy({ left: -getStep(), behavior: 'smooth' });
            });

            newsNextBtn.addEventListener('click', function () {
                postsSlider.scrollBy({ left: getStep(), behavior: 'smooth' });
            });

            postsSlider.addEventListener('scroll', updateNavState, { passive: true });
            window.addEventListener('resize', updateNavState);
            // Initial state might be wrong if wrapper is hidden (display: none via tabs), 
            // so we will update nav state when tab is shown too.
            updateNavState();
            
            // Add custom event listener so tab switching can refresh nav state
            wrapper.addEventListener('refreshNav', updateNavState);
        }
    });

    // News Tabs logic
    var tabBtns = document.querySelectorAll('.nu-news-tab-btn');
    var tabPanes = document.querySelectorAll('.nu-news-tab-pane');

    if (tabBtns.length && tabPanes.length) {
        var isAnimating = false;

        tabBtns.forEach(function (btn) {
            btn.addEventListener('click', function () {
                if (isAnimating) return;
                var targetId = btn.getAttribute('data-target');
                var activePane = null;
                var targetPane = null;

                tabPanes.forEach(function (pane) {
                    if (!pane.classList.contains('hidden')) {
                        activePane = pane;
                    }
                    if (pane.id === targetId) {
                        targetPane = pane;
                    }
                });

                if (activePane && activePane.id === targetId) return;

                isAnimating = true;
                
                // Update Button states
                tabBtns.forEach(function (b) {
                    if (b.getAttribute('data-target') === targetId) {
                        b.classList.add('active', 'border-[#b8d7c4]', 'bg-[#e8f5ee]', 'text-[#13653f]');
                        b.classList.remove('border-transparent', 'text-[#4e6357]');
                    } else {
                        b.classList.remove('active', 'border-[#b8d7c4]', 'bg-[#e8f5ee]', 'text-[#13653f]');
                        b.classList.add('border-transparent', 'text-[#4e6357]');
                    }
                });

                function showTarget() {
                    if (!targetPane) return;
                    targetPane.classList.remove('hidden');
                    
                    // Small delay for DOM to register display: block before animating opacity
                    setTimeout(function() {
                        targetPane.classList.remove('opacity-0', 'translate-y-4');
                        targetPane.classList.add('opacity-100', 'translate-y-0');
                        
                        // Trigger nav refresh for sliders inside this pane
                        var activeWrapper = targetPane.querySelector('.news-slider-wrapper');
                        if (activeWrapper) {
                            activeWrapper.dispatchEvent(new Event('refreshNav'));
                        }

                        setTimeout(function() {
                            isAnimating = false;
                        }, 300);
                    }, 30);
                }

                // Hide currently active pane
                if (activePane) {
                    activePane.classList.remove('opacity-100', 'translate-y-0');
                    activePane.classList.add('opacity-0', 'translate-y-4');
                    
                    setTimeout(function() {
                        activePane.classList.add('hidden');
                        showTarget();
                    }, 300); // Wait for fade out duration
                } else {
                    showTarget();
                }
            });
        });
    }
}
