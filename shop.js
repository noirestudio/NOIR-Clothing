document.addEventListener("DOMContentLoaded", function () {

    /* =========================================================
       NOIRÉ — SHOP
       ========================================================= */

    var menuButton = document.querySelector(".menu-button");
    var menuClose = document.querySelector(".menu-close");
    var menuOverlay = document.querySelector(".menu-overlay");
    var menuItems = document.querySelectorAll(".menu-item");

    var pageTransition = document.querySelector(".page-transition");
    var transitionTitle = document.querySelector(".transition-title");
    var transitionNumber = document.querySelector(".transition-number");

    var slides = document.querySelectorAll(".campaign-slide");
    var slideCounter = document.querySelector(".current-slide");

    var filters = document.querySelectorAll(".filter");
    var products = document.querySelectorAll(".shop-product");

    var revealElements = document.querySelectorAll(
        ".reveal-up, .reveal-left, .reveal-right, .reveal-scale, .reveal-line"
    );

    var currentSlide = 0;
    var slideInterval = null;
    var isTransitioning = false;


    /* =========================================================
       PAGE TRANSITION
       ========================================================= */

    function cancelTransitionAnimations() {

        if (!pageTransition) {
            return;
        }

        var animations =
            pageTransition.getAnimations();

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

        setTransitionState(
            "inset(0 0 0 0)"
        );

        requestAnimationFrame(function () {

            requestAnimationFrame(function () {

                var animation =
                    pageTransition.animate(
                        [
                            {
                                clipPath:
                                    "inset(0 0 0 0)"
                            },
                            {
                                clipPath:
                                    "inset(0 0 100% 0)"
                            }
                        ],
                        {
                            duration: 1050,
                            easing:
                                "cubic-bezier(.76,0,.24,1)",
                            fill: "forwards"
                        }
                    );

                animation.finished.then(
                    function () {

                        pageTransition.style.clipPath =
                            "inset(0 0 100% 0)";

                        pageTransition.style.visibility =
                            "hidden";

                    }
                ).catch(function () {});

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

            window.location.href =
                destination;

            return;

        }

        cancelTransitionAnimations();

        setTransitionState(
            "inset(100% 0 0 0)"
        );

        requestAnimationFrame(function () {

            requestAnimationFrame(function () {

                var animation =
                    pageTransition.animate(
                        [
                            {
                                clipPath:
                                    "inset(100% 0 0 0)"
                            },
                            {
                                clipPath:
                                    "inset(0 0 0 0)"
                            }
                        ],
                        {
                            duration: 1050,
                            easing:
                                "cubic-bezier(.76,0,.24,1)",
                            fill: "forwards"
                        }
                    );

                animation.finished.then(
                    function () {

                        window.location.href =
                            destination;

                    }
                ).catch(function () {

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

        window.addEventListener(
            "load",
            function () {

                revealPage();

                setTimeout(function() {
                    if (window.location.hash) {
                        var targetId = window.location.hash.substring(1);
                        var targetElement = document.getElementById(targetId);
                        if (targetElement && targetElement.classList.contains('shop-product')) {
                            var yOffset = -150; 
                            var y = targetElement.getBoundingClientRect().top + window.scrollY + yOffset;
                            window.scrollTo({top: y, behavior: 'smooth'});
                            
                            targetElement.classList.add("product-highlight");
                            setTimeout(function() {
                                targetElement.classList.remove("product-highlight");
                            }, 3500); // 3.5s highlight
                        }
                    }
                }, 1200);

            },
            { once: true }
        );

    }


    /* =========================================================
       BROWSER BACK / FORWARD
       ========================================================= */

    window.addEventListener(
        "pageshow",
        function (event) {

            if (
                event.persisted &&
                pageTransition
            ) {

                isTransitioning = false;

                cancelTransitionAnimations();

                pageTransition.style.animation =
                    "none";

                pageTransition.style.visibility =
                    "hidden";

                pageTransition.style.pointerEvents =
                    "none";

                pageTransition.style.clipPath =
                    "inset(0 0 100% 0)";

            }

        }
    );


    /* =========================================================
       MENU
       ========================================================= */

    if (menuButton && menuOverlay) {

        menuButton.addEventListener(
            "click",
            function () {

                menuOverlay.classList.add(
                    "active"
                );

                document.body.classList.add(
                    "menu-open"
                );

                startCampaign();

            }
        );

    }


    function closeMenu() {

        if (menuOverlay) {

            menuOverlay.classList.remove(
                "active"
            );

        }

        document.body.classList.remove(
            "menu-open"
        );

        stopCampaign();

    }


    if (menuClose) {

        menuClose.addEventListener(
            "click",
            function () {

                closeMenu();

            }
        );

    }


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
       MAGNETIC MENU
       ========================================================= */

    for (var j = 0; j < menuItems.length; j++) {

        (function (item) {

            var title =
                item.querySelector(
                    ".menu-title"
                );

            if (!title) {
                return;
            }

            item.addEventListener(
                "mousemove",
                function (event) {

                    var rect =
                        item.getBoundingClientRect();

                    var x =
                        event.clientX -
                        rect.left -
                        rect.width / 2;

                    var y =
                        event.clientY -
                        rect.top -
                        rect.height / 2;

                    title.style.transform =
                        "translate(" +
                        (x * 0.04) +
                        "px, " +
                        (y * 0.025) +
                        "px)";

                }
            );

            item.addEventListener(
                "mouseleave",
                function () {

                    title.style.transform =
                        "translate(0, 0)";

                }
            );

        })(menuItems[j]);

    }


    /* =========================================================
       CAMPAIGN SLIDES
       ========================================================= */

    function showSlide(index) {

        if (slides.length === 0) {
            return;
        }

        for (var i = 0; i < slides.length; i++) {

            slides[i].classList.remove(
                "active"
            );

        }

        slides[index].classList.add(
            "active"
        );

        if (slideCounter) {

            slideCounter.textContent =
                String(index + 1).padStart(
                    2,
                    "0"
                );

        }

    }


    function startCampaign() {

        if (slides.length === 0) {
            return;
        }

        stopCampaign();

        showSlide(currentSlide);

        if (slides.length <= 1) {
            return;
        }

        slideInterval = setInterval(
            function () {

                currentSlide++;

                if (
                    currentSlide >=
                    slides.length
                ) {
                    currentSlide = 0;
                }

                showSlide(currentSlide);

            },
            3500
        );

    }


    function stopCampaign() {

        if (slideInterval !== null) {

            clearInterval(slideInterval);

            slideInterval = null;

        }

    }


    /* =========================================================
       SHOP FILTER
       ========================================================= */

    for (var m = 0; m < filters.length; m++) {

        (function (filter) {

            filter.addEventListener(
                "click",
                function () {

                    var category =
                        filter.getAttribute(
                            "data-filter"
                        ) || "all";

                    for (
                        var i = 0;
                        i < filters.length;
                        i++
                    ) {

                        filters[i].classList.remove(
                            "active"
                        );

                    }

                    filter.classList.add(
                        "active"
                    );

                    for (
                        var j = 0;
                        j < products.length;
                        j++
                    ) {

                        var product =
                            products[j];

                        var productCategory =
                            product.getAttribute(
                                "data-category"
                            );

                        if (
                            category === "all" ||
                            productCategory === category
                        ) {

                            product.style.display =
                                "";

                        } else {

                            product.style.display =
                                "none";

                        }

                    }

                }
            );

        })(filters[m]);

    }


    /* =========================================================
       PRODUCT IMAGE HOVER
       ========================================================= */

    for (
        var p = 0;
        p < products.length;
        p++
    ) {

        (function (product) {

            var image =
                product.querySelector(
                    ".product-img-front"
                ) ||
                product.querySelector(
                    ".product-image img"
                ) ||
                product.querySelector(
                    "img"
                );

            if (!image) {
                return;
            }

            product.addEventListener(
                "mousemove",
                function (event) {

                    var rect =
                        product.getBoundingClientRect();

                    var x =
                        event.clientX -
                        rect.left -
                        rect.width / 2;

                    var y =
                        event.clientY -
                        rect.top -
                        rect.height / 2;

                    image.style.transform =
                        "translate(" +
                        (x * 0.02) +
                        "px, " +
                        (y * 0.02) +
                        "px) scale(1.03)";

                }
            );

            product.addEventListener(
                "mouseleave",
                function () {

                    image.style.transform =
                        "translate(0, 0) scale(1)";

                }
            );

        })(products[p]);

    }


    /* =========================================================
       PRODUCT SECOND IMAGE
       ========================================================= */

    for (
        var q = 0;
        q < products.length;
        q++
    ) {

        (function (product) {

            var front =
                product.querySelector(
                    ".product-img-front"
                );

            var back =
                product.querySelector(
                    ".product-img-back"
                );

            if (!front || !back) {
                return;
            }

            var hoverTimer = null;

            product.addEventListener(
                "mouseenter",
                function () {

                    clearTimeout(
                        hoverTimer
                    );

                    hoverTimer = setTimeout(
                        function () {

                            product.classList.add(
                                "show-second-image"
                            );

                        },
                        1200
                    );

                }
            );

            product.addEventListener(
                "mouseleave",
                function () {

                    clearTimeout(
                        hoverTimer
                    );

                    product.classList.remove(
                        "show-second-image"
                    );

                }
            );

        })(products[q]);

    }


    /* =========================================================
       SCROLL ANIMATIONS
       ========================================================= */

    for (var s = 0; s < products.length; s++) {

        products[s].classList.add("reveal-up");

        products[s].style.transitionDelay =
            ((s % 3) * 0.12) + "s";

    }

    var allRevealElements = document.querySelectorAll(
        ".reveal-up, .reveal-left, .reveal-right, .reveal-scale, .reveal-image, .reveal-line"
    );

    /*
     * Never leave reveal elements permanently hidden if an observer,
     * page transition, or cached-page timing event runs out of order.
     * Elements already in/near the viewport are activated immediately;
     * the observer handles the rest as the user scrolls.
     */
    function activateVisibleReveals() {

        for (var i = 0; i < allRevealElements.length; i++) {

            var element = allRevealElements[i];
            var rect = element.getBoundingClientRect();

            if (rect.top < window.innerHeight && rect.bottom > 0) {
                element.classList.add("active");
            }

        }

    }

    if (allRevealElements.length > 0) {

        if ("IntersectionObserver" in window) {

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

            for (var i = 0; i < allRevealElements.length; i++) {
                revealObserver.observe(allRevealElements[i]);
            }

        }

        /* Activate the first viewport without depending on load timing. */
        requestAnimationFrame(function () {
            activateVisibleReveals();
        });

        window.addEventListener("load", function () {
            activateVisibleReveals();
        }, { once: true });

        window.addEventListener("resize", activateVisibleReveals);

        /* Mobile fallback: reveal products as they approach the viewport even
           if IntersectionObserver is delayed by a mobile browser/page cache. */
        function revealShopProductsOnScroll() {
            var mobile = window.matchMedia && window.matchMedia("(max-width: 600px)").matches;
            if (!mobile) return;

            for (var p = 0; p < products.length; p++) {
                var product = products[p];
                if (product.classList.contains("hidden") || product.classList.contains("active")) continue;
                var rect = product.getBoundingClientRect();
                if (rect.top < window.innerHeight * 1.12 && rect.bottom > -40) {
                    product.classList.add("active");
                }
            }
        }

        window.addEventListener("scroll", revealShopProductsOnScroll, { passive: true });
        window.addEventListener("load", revealShopProductsOnScroll, { once: true });
        setTimeout(revealShopProductsOnScroll, 120);
        setTimeout(revealShopProductsOnScroll, 500);

    }


    /* =========================================================
       HOMEPAGE PRODUCT -> SHOP PRODUCT
       Supports both ?product=1 and #product-1 links.
       ========================================================= */

    function highlightRequestedProduct() {

        var params = new URLSearchParams(window.location.search);
        var requestedProduct = params.get("product");

        if (!requestedProduct) {
            var hashMatch = (window.location.hash || "").match(/^#product-(\d+)$/i);
            if (hashMatch) {
                requestedProduct = hashMatch[1];
            }
        }

        if (!requestedProduct) {
            return;
        }

        var targetProduct = document.querySelector(
            '.shop-product[data-product-id="' + requestedProduct + '"]'
        );

        if (!targetProduct) {
            return;
        }

        setTimeout(function () {

            targetProduct.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

            setTimeout(function () {

                targetProduct.classList.add("product-highlight");

                setTimeout(function () {
                    targetProduct.classList.remove("product-highlight");
                }, 3600);

            }, 500);

        }, 300);

    }

    highlightRequestedProduct();


    /* =========================================================
       CLEANUP
       ========================================================= */

    window.addEventListener(
        "beforeunload",
        function () {

            stopCampaign();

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
