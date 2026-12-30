function getPanel(toggle) {
    if (!toggle) return null;
    var panelId = toggle.getAttribute('aria-controls');
    return panelId ? document.getElementById(panelId) : null;
}

export function initNavigation() {
    var menuToggle = document.getElementById('nu-menu-toggle');
    var mobileNav = document.getElementById('nu-mobile-nav');
    var mobileDropdownToggles = document.querySelectorAll('.nu-mobile-dropdown-toggle');
    var desktopDropdownToggles = document.querySelectorAll('.nu-nav-dropdown-toggle');

    function getDirectToggle(item) {
        return item ? item.querySelector(':scope > .nu-mobile-dropdown-toggle, :scope > .nu-nav-dropdown-toggle') : null;
    }

    function isDesktopDropdownPanel(panel) {
        return !!(panel && panel.id && panel.id.indexOf('nu-nav-dropdown-') === 0);
    }

    function setPanelVisualState(panel, isOpen) {
        if (!panel) return;

        if (isDesktopDropdownPanel(panel)) {
            panel.classList.toggle('opacity-100', isOpen);
            panel.classList.toggle('visible', isOpen);
            panel.classList.toggle('pointer-events-auto', isOpen);
            panel.classList.toggle('translate-y-0', isOpen);
            panel.classList.toggle('scale-100', isOpen);

            panel.classList.toggle('opacity-0', !isOpen);
            panel.classList.toggle('invisible', !isOpen);
            panel.classList.toggle('pointer-events-none', !isOpen);
            panel.classList.toggle('-translate-y-1', !isOpen);
            panel.classList.toggle('scale-95', !isOpen);
            return;
        }

        // Mobile accordion animation
        var isCurrentlyHidden = panel.classList.contains('hidden');
        
        if (isOpen && isCurrentlyHidden) {
            panel.classList.remove('hidden');
            var height = panel.scrollHeight;
            panel.style.overflow = 'hidden';
            panel.style.height = '0px';
            panel.style.opacity = '0';
            panel.style.transition = 'height 300ms ease-out, opacity 300ms ease-out';
            
            void panel.offsetWidth; // force reflow
            
            panel.style.height = height + 'px';
            panel.style.opacity = '1';
            
            setTimeout(function() {
                panel.style.height = '';
                panel.style.overflow = '';
                panel.style.transition = '';
            }, 300);
        } else if (!isOpen && !isCurrentlyHidden) {
            var currentHeight = panel.scrollHeight;
            // if parent is already hidden, skip animation
            var isParentHidden = !panel.offsetParent;
            if (isParentHidden) {
                panel.classList.add('hidden');
                return;
            }

            panel.style.overflow = 'hidden';
            panel.style.height = currentHeight + 'px';
            panel.style.transition = 'height 300ms ease-out, opacity 300ms ease-out';
            
            void panel.offsetWidth;
            
            panel.style.height = '0px';
            panel.style.opacity = '0';
            
            setTimeout(function() {
                panel.classList.add('hidden');
                panel.style.height = '';
                panel.style.overflow = '';
                panel.style.transition = '';
                panel.style.opacity = '';
            }, 300);
        }
    }

    function setToggleVisualState(toggle, isOpen) {
        if (!toggle) return;

        var caret = toggle.querySelector('.nu-nav-caret, .nu-mobile-caret');
        var panel = getPanel(toggle);

        toggle.setAttribute('aria-expanded', String(isOpen));

        if (caret) {
            caret.classList.toggle('rotate-180', isOpen);
        }

        if (panel) {
            setPanelVisualState(panel, isOpen);
        }

        var parentItem = toggle.closest('.nu-nav-item-dropdown, .nu-mobile-item-dropdown');
        if (parentItem) {
            parentItem.classList.toggle('is-open', isOpen);
        }
    }

    function closeChildDropdowns(itemSelector, root) {
        if (!root) return;

        root.querySelectorAll(itemSelector).forEach(function (item) {
            var toggle = getDirectToggle(item);
            if (toggle) {
                setToggleVisualState(toggle, false);
            }
        });
    }

    function closeSiblingDropdowns(itemSelector, currentItem) {
        if (!currentItem || !currentItem.parentElement) return;

        var siblings = currentItem.parentElement.querySelectorAll(':scope > ' + itemSelector);
        siblings.forEach(function (item) {
            if (item === currentItem) return;
            var toggle = getDirectToggle(item);
            if (!toggle) return;
            setToggleVisualState(toggle, false);
            closeChildDropdowns(itemSelector, item);
        });
    }

    function setMobileMenuState(isOpen) {
        if (!menuToggle || !mobileNav) return;

        menuToggle.setAttribute('aria-expanded', String(isOpen));
        mobileNav.setAttribute('aria-hidden', String(!isOpen));

        var bars = menuToggle.querySelectorAll(':scope > span');
        if (bars.length === 3) {
            bars[0].classList.toggle('translate-y-[7px]', isOpen);
            bars[0].classList.toggle('rotate-45', isOpen);
            bars[1].classList.toggle('opacity-0', isOpen);
            bars[2].classList.toggle('-translate-y-[7px]', isOpen);
            bars[2].classList.toggle('-rotate-45', isOpen);
        }

        var isCurrentlyHidden = mobileNav.classList.contains('hidden');

        if (isOpen && isCurrentlyHidden) {
            mobileNav.classList.remove('hidden');
            mobileNav.scrollTop = 0;
            
            var targetHeight = mobileNav.scrollHeight;
            mobileNav.style.overflowY = 'hidden';
            mobileNav.style.height = '0px';
            mobileNav.style.opacity = '0';
            mobileNav.style.transition = 'height 350ms cubic-bezier(0.4, 0, 0.2, 1), opacity 350ms cubic-bezier(0.4, 0, 0.2, 1), transform 350ms cubic-bezier(0.4, 0, 0.2, 1)';
            mobileNav.style.transform = 'translateY(-10px)';
            
            void mobileNav.offsetWidth;
            
            var maxHeight = window.innerHeight - 80;
            var finalHeight = targetHeight > maxHeight ? maxHeight : targetHeight;
            
            mobileNav.style.height = finalHeight + 'px';
            mobileNav.style.opacity = '1';
            mobileNav.style.transform = 'translateY(0)';
            
            setTimeout(function() {
                mobileNav.style.height = '';
                mobileNav.style.overflowY = 'auto'; // allow scrolling again
                mobileNav.style.transition = '';
                mobileNav.style.transform = '';
            }, 350);
        } else if (!isOpen && !isCurrentlyHidden) {
            var currentHeight = mobileNav.offsetHeight;
            
            mobileNav.style.overflowY = 'hidden';
            mobileNav.style.height = currentHeight + 'px';
            mobileNav.style.transition = 'height 350ms cubic-bezier(0.4, 0, 0.2, 1), opacity 350ms cubic-bezier(0.4, 0, 0.2, 1), transform 350ms cubic-bezier(0.4, 0, 0.2, 1)';
            
            void mobileNav.offsetWidth;
            
            mobileNav.style.height = '0px';
            mobileNav.style.opacity = '0';
            mobileNav.style.transform = 'translateY(-10px)';
            
            setTimeout(function() {
                mobileNav.classList.add('hidden');
                mobileNav.style.height = '';
                mobileNav.style.overflowY = '';
                mobileNav.style.transition = '';
                mobileNav.style.transform = '';
                mobileNav.style.opacity = '';
                closeChildDropdowns('.nu-mobile-item-dropdown', mobileNav);
            }, 350);
        }
    }

    if (menuToggle && mobileNav) {
        menuToggle.addEventListener('click', function () {
            var isOpen = mobileNav.classList.contains('hidden');
            setMobileMenuState(isOpen);
        });

        mobileNav.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                setMobileMenuState(false);
            });
        });
    }

    mobileDropdownToggles.forEach(function (toggle) {
        var currentItem = toggle.closest('.nu-mobile-item-dropdown');
        if (!currentItem) return;

        toggle.addEventListener('click', function () {
            closeSiblingDropdowns('.nu-mobile-item-dropdown', currentItem);
            var openNow = toggle.getAttribute('aria-expanded') !== 'true';
            setToggleVisualState(toggle, openNow);
        });
    });

    desktopDropdownToggles.forEach(function (toggle) {
        var currentItem = toggle.closest('.nu-nav-item-dropdown');
        if (!currentItem) return;
        var closeTimer = null;

        function clearPendingClose() {
            if (!closeTimer) return;
            window.clearTimeout(closeTimer);
            closeTimer = null;
        }

        function scheduleClose() {
            clearPendingClose();
            closeTimer = window.setTimeout(function () {
                setToggleVisualState(toggle, false);
                closeChildDropdowns('.nu-nav-item-dropdown', currentItem);
            }, 50);
        }

        toggle.addEventListener('click', function (event) {
            event.preventDefault();
            clearPendingClose();
            closeSiblingDropdowns('.nu-nav-item-dropdown', currentItem);
            var openNow = toggle.getAttribute('aria-expanded') !== 'true';
            setToggleVisualState(toggle, openNow);
        });

        currentItem.addEventListener('mouseenter', function () {
            if (!window.matchMedia('(min-width: 901px)').matches) return;
            clearPendingClose();
            closeSiblingDropdowns('.nu-nav-item-dropdown', currentItem);
            setToggleVisualState(toggle, true);
        });

        currentItem.addEventListener('mouseleave', function () {
            if (!window.matchMedia('(min-width: 901px)').matches) return;
            scheduleClose();
        });
    });

    document.addEventListener('click', function (event) {
        document.querySelectorAll('.nu-nav-item-dropdown').forEach(function (item) {
            if (item.contains(event.target)) return;
            var toggle = getDirectToggle(item);
            if (!toggle) return;
            setToggleVisualState(toggle, false);
            closeChildDropdowns('.nu-nav-item-dropdown', item);
        });
    });

    document.addEventListener('keydown', function (event) {
        if (event.key !== 'Escape') return;

        document.querySelectorAll('.nu-nav-item-dropdown, .nu-mobile-item-dropdown').forEach(function (item) {
            var toggle = getDirectToggle(item);
            if (!toggle) return;
            setToggleVisualState(toggle, false);
        });

        if (mobileNav && !mobileNav.classList.contains('hidden')) {
            setMobileMenuState(false);
        }
    });
}

export function setActiveNavItems() {
    var currentPath = window.location.pathname.replace(/\/$/, "");
    if (currentPath === "") currentPath = "/";

    var allLinks = document.querySelectorAll('header nav a, #nu-mobile-nav a');

    allLinks.forEach(function(link) {
        var href = link.getAttribute('href');
        if (!href) return;
        
        var linkPath = href;
        if (href.startsWith('http')) {
            try {
                var url = new URL(href);
                if (url.host !== window.location.host) return;
                linkPath = url.pathname;
            } catch(e) {}
        }
        linkPath = linkPath.replace(/\/$/, "");
        if (linkPath === "") linkPath = "/";

        if (linkPath === currentPath) {
            // Apply active style to the link itself
            if (link.closest('nav')) {
                link.classList.add('bg-[#e7f5ec]', 'text-[#13653f]');
            } else if (link.closest('#nu-mobile-nav')) {
                link.classList.add('bg-[#e7f5ec]', 'text-[#13653f]', 'px-3', 'rounded-lg');
                link.classList.remove('border-b');
            }
            
            // Traverse up to find parent dropdown toggles and apply active style to them
            var itemParent = link.closest('.nu-nav-item-dropdown, .nu-mobile-item-dropdown');
            while (itemParent) {
                var toggleBtn = itemParent.querySelector(':scope > .nu-nav-dropdown-toggle, :scope > .nu-mobile-dropdown-toggle');
                if (toggleBtn) {
                    if (toggleBtn.classList.contains('nu-nav-dropdown-toggle')) {
                        toggleBtn.classList.add('bg-[#e7f5ec]', 'text-[#13653f]');
                    }
                    if (toggleBtn.classList.contains('nu-mobile-dropdown-toggle')) {
                        toggleBtn.classList.add('bg-[#e7f5ec]', 'text-[#13653f]', 'px-3', 'rounded-lg');
                        toggleBtn.classList.remove('border-b');
                    }
                }
                
                // On mobile, auto-expand the parent panel so the active item is visible
                if (itemParent.classList.contains('nu-mobile-item-dropdown')) {
                    var panel = getPanel(toggleBtn);
                    if (panel) {
                        panel.classList.remove('hidden');
                        if (toggleBtn) {
                            toggleBtn.setAttribute('aria-expanded', 'true');
                            var caret = toggleBtn.querySelector('.nu-mobile-caret');
                            if (caret) caret.classList.add('rotate-180');
                        }
                    }
                }

                itemParent = itemParent.parentElement.closest('.nu-nav-item-dropdown, .nu-mobile-item-dropdown');
            }
        }
    });
}
