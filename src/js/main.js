import { initNavigation, setActiveNavItems } from './modules/navigation.js';
import { initCarousels } from './modules/carousel.js';
import { initRevealAnimations } from './modules/reveal.js';
import { initAwardsDots } from './modules/awards.js';
import { initDynamicMarquees } from './modules/marquee.js';

(function () {
    'use strict';

    function init() {
        initNavigation();
        setActiveNavItems();
        initCarousels();
        initRevealAnimations();
        initAwardsDots();
        initDynamicMarquees();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
