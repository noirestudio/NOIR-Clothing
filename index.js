document.addEventListener("DOMContentLoaded", function () {

    /* =========================================================
       NOIRÉ — INDEX / HOME
       ========================================================= */

    var menuButton = document.querySelector("#menu-toggle");
    var menuClose = document.querySelector("#menu-close");
    var menuOverlay = document.querySelector("#menu-overlay");
    var menuItems = document.querySelectorAll(".menu-item");
    var menuBgImg = document.querySelector("#menu-bg-img");

    var pageTransition = document.querySelector(".page-transition");
    var transitionTitle = document.querySelector(".transition-title");
    var transitionNumber = document.querySelector(".transition-number");

    var cursor = document.querySelector(".cursor");

    var revealElements = document.querySelectorAll(
        ".reveal-up, .reveal-left, .reveal-right, .reveal-scale, .reveal-image, .reveal-line"
    );
    var featureImages = document.querySelectorAll(".feature-image img");

    var heroSlides = document.querySelectorAll(".hero-slide");
    var currentHeroSlide = 0;
    var heroInterval = null;

    var isTransitioning = false;

    /* Background images that rotate in the menu */
    var menuBgImages = [
        "images/jacket front.webp",
        "images/t shirt front.webp",
        "images/hoodie2 front.webp"
    ];


    /* =========================================================
       PAGE TRANSITION
       ========================================================= */

    function cancelTransitionAnimations() {

        if (!pageTransition) {
            return;
        }

        var animations = pageTransition.getAnimations();

        for (var i = 0; i < animations.length; i++) {
            animations[i].cancel();
        }

    }


    function setTransitionState(clipPath) {

        if (!pageTransition) {
            return;
        }

        pageTransition.style.animation = "none";
        pageTransition.style.visibility = "visible";
        pageTransition.style.pointerEvents = "none";
        pageTransition.style.clipPath = clipPath;

    }


    function revealPage() {

        if (!pageTransition) {
            return;
        }

        cancelTransitionAnimations();

        setTransitionState("inset(0 0 0 0)");

        requestAnimationFrame(function () {

            requestAnimationFrame(function () {

                var animation = pageTransition.animate(
                    [
                        {
                            clipPath: "inset(0 0 0 0)"
                        },
                        {
                            clipPath: "inset(0 0 100% 0)"
                        }
                    ],
                    {
                        duration: 1050,
                        easing: "cubic-bezier(.76,0,.24,1)",
                        fill: "forwards"
                    }
                );

                animation.finished.then(function () {

                    pageTransition.style.clipPath =
                        "inset(0 0 100% 0)";

                    pageTransition.style.visibility =
                        "hidden";

                }).catch(function () {});

            });

        });

    }


    function navigateWithTransition(item) {

        if (isTransitioning) {
            return;
        }

        var destination = item.getAttribute("href");

        if (!destination || destination === "#" || destination.startsWith("mailto:") || destination.startsWith("http")) {
            return;
        }

        isTransitioning = true;

        var page = item.getAttribute("data-page");
        var number = item.getAttribute("data-number") || "";

        if (!page) {
            var destLower = destination.toLowerCase();
            if (destLower.includes("index.html")) {
                page = "HOME";
                number = "01";
            } else if (destLower.includes("shop.html")) {
                page = "SHOP";
                number = "02";
            } else if (destLower.includes("about.html")) {
                page = "ABOUT";
                number = "03";
            } else if (destLower.includes("contact.html")) {
                page = "CONTACT";
                number = "04";
            } else {
                page = "NOIRÉ";
            }
        }

        if (transitionTitle) {
            transitionTitle.textContent = page;
        }

        if (transitionNumber) {
            transitionNumber.textContent = number;
        }

        closeMenu();

        if (!pageTransition) {
            window.location.href = destination;
            return;
        }

        cancelTransitionAnimations();

        setTransitionState(
            "inset(100% 0 0 0)"
        );

        requestAnimationFrame(function () {

            requestAnimationFrame(function () {

                var animation = pageTransition.animate(
                    [
                        {
                            clipPath: "inset(100% 0 0 0)"
                        },
                        {
                            clipPath: "inset(0 0 0 0)"
                        }
                    ],
                    {
                        duration: 1050,
                        easing: "cubic-bezier(.76,0,.24,1)",
                        fill: "forwards"
                    }
                );

                animation.finished.then(function () {

                    window.location.href =
                        destination;

                }).catch(function () {

                    window.location.href =
                        destination;

                });

            });

        });

    }


    /* =========================================================
       INITIAL PAGE REVEAL
       ========================================================= */

    if (pageTransition) {

        cancelTransitionAnimations();

        setTransitionState(
            "inset(0 0 0 0)"
        );

        window.addEventListener("load", function () {

            revealPage();
            startHeroSlideshow();

        }, { once: true });

    } else {
        startHeroSlideshow();
    }


    /* =========================================================
       BROWSER BACK / FORWARD
       ========================================================= */

    window.addEventListener("pageshow", function (event) {

        if (event.persisted && pageTransition) {

            isTransitioning = false;

            cancelTransitionAnimations();

            pageTransition.style.animation = "none";
            pageTransition.style.visibility = "hidden";
            pageTransition.style.pointerEvents = "none";
            pageTransition.style.clipPath =
                "inset(0 0 100% 0)";

        }

    });


    /* =========================================================
       LETTER SPLITTING
       ========================================================= */

    function splitMenuLetters() {

        var textSpans = document.querySelectorAll(".menu-item-text");

        for (var i = 0; i < textSpans.length; i++) {

            var span = textSpans[i];
            var word = span.getAttribute("data-text") || "";

            span.innerHTML = "";

            for (var c = 0; c < word.length; c++) {

                var ch = word[c] === " " ? "\u00a0" : word[c];
                var delay = c * 0.04;

                var letterEl = document.createElement("span");
                letterEl.className = "menu-letter";
                letterEl.style.lineHeight = "1";

                var inner = document.createElement("span");
                inner.className = "menu-letter-inner";
                inner.style.transitionDelay = delay + "s";

                var top = document.createElement("span");
                top.textContent = ch;

                var bottom = document.createElement("span");
                bottom.textContent = ch;

                inner.appendChild(top);
                inner.appendChild(bottom);
                letterEl.appendChild(inner);
                span.appendChild(letterEl);

            }

        }

    }

    splitMenuLetters();


    /* =========================================================
       MENU OPEN
       ========================================================= */

    function openMenu() {

        if (!menuOverlay) { return; }

        menuOverlay.classList.add("active");
        document.body.classList.add("menu-open");

        if (menuButton) {
            menuButton.classList.add("active");
        }

    }


    /* =========================================================
       MENU CLOSE
       ========================================================= */

    function closeMenu() {

        if (menuOverlay) {
            menuOverlay.classList.remove("active");
        }

        document.body.classList.remove("menu-open");

        if (menuButton) {
            menuButton.classList.remove("active");
        }

    }


    if (menuButton) {
        menuButton.addEventListener("click", function () {
            if (menuOverlay && menuOverlay.classList.contains("active")) {
                closeMenu();
            } else {
                openMenu();
            }
        });
    }


    if (menuClose) {
        menuClose.addEventListener("click", function () {
            closeMenu();
        });
    }


    /* =========================================================
       ESC
       ========================================================= */

    document.addEventListener(
        "keydown",
        function (event) {

            if (event.key === "Escape") {

                closeMenu();

            }

        }
    );


    /* =========================================================
       PAGE NAVIGATION
       ========================================================= */

    var allLinks = document.querySelectorAll("a");

    for (var i = 0; i < allLinks.length; i++) {

        allLinks[i].addEventListener(
            "click",
            function (event) {

                var href = this.getAttribute("href");

                if (
                    !href ||
                    href === "#" ||
                    href.startsWith("mailto:") ||
                    href.startsWith("http") ||
                    this.hasAttribute("target")
                ) {
                    return;
                }

                event.preventDefault();

                navigateWithTransition(this);

            }
        );

    }


    /* =========================================================
       HERO SLIDESHOW (campaign slideshow removed — menu uses static bg)
       ========================================================= */

    /* =========================================================
       HERO SLIDESHOW
       ========================================================= */

    function showHeroSlide(index) {
        if (heroSlides.length === 0) return;
        
        for (var i = 0; i < heroSlides.length; i++) {
            heroSlides[i].classList.remove("active");
        }
        
        heroSlides[index].classList.add("active");
    }

    function startHeroSlideshow() {
        if (heroSlides.length <= 1) return;
        
        if (heroInterval !== null) {
            clearInterval(heroInterval);
        }
        
        heroInterval = setInterval(function () {
            currentHeroSlide++;
            if (currentHeroSlide >= heroSlides.length) {
                currentHeroSlide = 0;
            }
            showHeroSlide(currentHeroSlide);
        }, 2000);
    }

    /* =========================================================
       MENU ITEM HOVER — BG IMAGE SWAP
       ========================================================= */

    for (var j = 0; j < menuItems.length; j++) {

        (function (item, idx) {

            item.addEventListener("mouseenter", function () {

                if (menuBgImg && menuBgImages[idx]) {
                    menuBgImg.src = menuBgImages[idx];
                }

            });

        })(menuItems[j], j);

    }


    /* =========================================================
       CUSTOM CURSOR
       ========================================================= */

    if (cursor) {

        document.addEventListener(
            "mousemove",
            function (event) {

                cursor.style.left =
                    event.clientX + "px";

                cursor.style.top =
                    event.clientY + "px";

            }
        );

        var cursorTargets =
            document.querySelectorAll(
                "a, button, .product, .circle-link, .menu-item"
            );

        for (
            var k = 0;
            k < cursorTargets.length;
            k++
        ) {

            cursorTargets[k].addEventListener(
                "mouseenter",
                function () {

                    cursor.classList.add(
                        "cursor-active"
                    );

                }
            );

            cursorTargets[k].addEventListener(
                "mouseleave",
                function () {

                    cursor.classList.remove(
                        "cursor-active"
                    );

                }
            );

        }

    }


    /* =========================================================
       FEATURE IMAGE PARALLAX
       ========================================================= */

    if (featureImages.length > 0) {

        function updateFeatureParallax() {

            for (
                var i = 0;
                i < featureImages.length;
                i++
            ) {

                var image =
                    featureImages[i];

                var parent =
                    image.parentElement;

                if (!parent) {
                    continue;
                }

                var rect =
                    parent.getBoundingClientRect();

                var movement =
                    (
                        window.innerHeight / 2 -
                        rect.top
                    ) * 0.025;

                image.style.transform =
                    "translateY(" +
                    movement +
                    "px) scale(1.03)";

            }

        }

        window.addEventListener(
            "scroll",
            updateFeatureParallax,
            { passive: true }
        );

        updateFeatureParallax();

    }


    /* =========================================================
       SCROLL ANIMATIONS
       ========================================================= */

    if (revealElements.length > 0) {

        var revealObserver = new IntersectionObserver(
            function (entries, observer) {

                for (var i = 0; i < entries.length; i++) {

                    if (entries[i].isIntersecting) {

                        entries[i].target.classList.add("active");
                        observer.unobserve(entries[i].target);

                    }

                }

            },
            {
                root: null,
                rootMargin: "0px 0px -5% 0px",
                threshold: 0
            }
        );

        for (var i = 0; i < revealElements.length; i++) {
            revealObserver.observe(revealElements[i]);
        }

        setTimeout(function () {
            for (var i = 0; i < revealElements.length; i++) {
                var rect = revealElements[i].getBoundingClientRect();
                if (rect.top < window.innerHeight) {
                    revealElements[i].classList.add("active");
                }
            }
        }, 1200);

    }


    /* =========================================================
       CLEANUP
       ========================================================= */

    window.addEventListener(
        "beforeunload",
        function () {
            if (heroInterval !== null) {
                clearInterval(heroInterval);
            }
        }
    );


    /* =========================================================
       SHARED SEROTONINN-STYLE MENU ENHANCEMENT
       ========================================================= */
    (function initSerotoninnMenu() {
        var overlay = document.querySelector('#menu-overlay');
        var button = document.querySelector('#menu-toggle') || document.querySelector('.menu-button');
        var items = document.querySelectorAll('#menu-overlay .menu-item');
        var model = document.querySelector('#menu-model-img');
        if (!overlay || !button || !items.length) return;

        var pageName = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
        for (var n = 0; n < items.length; n++) {
            var href = (items[n].getAttribute('href') || '').toLowerCase().split('?')[0].split('#')[0];
            if (href === pageName || (pageName === '' && href === 'index.html')) items[n].classList.add('current');
        }

        var modelImages = [
            'images/jacket front.webp',
            'images/t shirt front.webp',
            'images/hoodie2 front.webp',
            'images/jacket2 front.webp'
        ];

        for (var i = 0; i < items.length; i++) {
            var text = items[i].querySelector('.menu-item-text');
            if (text && !text.querySelector('.menu-letter')) {
                var word = text.getAttribute('data-text') || text.textContent || '';
                text.textContent = '';
                for (var c = 0; c < word.length; c++) {
                    var letter = document.createElement('span');
                    letter.className = 'menu-letter';
                    var inner = document.createElement('span');
                    inner.className = 'menu-letter-inner';
                    inner.style.transitionDelay = (c * 0.035) + 's';
                    var top = document.createElement('span');
                    var bottom = document.createElement('span');
                    var ch = word[c] === ' ' ? '\u00a0' : word[c];
                    top.textContent = ch;
                    bottom.textContent = ch;
                    inner.appendChild(top);
                    inner.appendChild(bottom);
                    letter.appendChild(inner);
                    text.appendChild(letter);
                }
            }

            (function(item, index) {
                item.addEventListener('mouseenter', function() {
                    if (!model || !modelImages[index]) return;
                    model.style.opacity = '0.45';
                    window.setTimeout(function() {
                        model.src = modelImages[index];
                        model.style.opacity = '1';
                    }, 90);
                });
                item.addEventListener('mouseleave', function() {
                    if (model) model.style.opacity = '1';
                });
            })(items[i], i);
        }

        overlay.setAttribute('aria-hidden', overlay.classList.contains('active') ? 'false' : 'true');
        button.addEventListener('click', function() {
            window.setTimeout(function() {
                var open = overlay.classList.contains('active');
                overlay.setAttribute('aria-hidden', open ? 'false' : 'true');
                button.setAttribute('aria-expanded', open ? 'true' : 'false');
            }, 0);
        });

        overlay.addEventListener('click', function(e) {
            if (e.target === overlay) {
                overlay.classList.remove('active');
                document.body.classList.remove('menu-open');
                button.classList.remove('active');
                overlay.setAttribute('aria-hidden', 'true');
                button.setAttribute('aria-expanded', 'false');
            }
        });
    })();

});
