document.addEventListener("DOMContentLoaded", function () {

    /* =========================================================
       NOIRÉ — CONTACT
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

    var form = document.querySelector(".contact-form");
    var inputs = document.querySelectorAll(
        "input, textarea"
    );

    var revealElements = document.querySelectorAll(
        ".reveal-up, .reveal-left, .reveal-right, .reveal-scale, .reveal-image, .reveal-line"
    );

    var selectField = document.querySelector(".select-field");
    var selectToggle = document.querySelector(".select-toggle");
    var selectValue = document.querySelector(".select-value");
    var selectOptions = document.querySelectorAll(".select-option");
    var selectHiddenInput = document.querySelector(".select-hidden-input");

    var successModal = document.querySelector(".success-modal");
    var successClose = document.querySelector(".success-close");

    var emailField = document.querySelector('input[name="email"]');
    var emailFieldWrap = emailField ? emailField.closest(".field") : null;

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

            },
            { once: true }
        );

        /* Never allow a stuck page-transition overlay to cover the page. */
        window.setTimeout(function () {
            if (pageTransition && pageTransition.style.visibility !== "hidden") {
                pageTransition.style.clipPath = "inset(0 0 100% 0)";
                pageTransition.style.visibility = "hidden";
                pageTransition.style.pointerEvents = "none";
            }
        }, 1800);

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
       CAMPAIGN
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
       CUSTOM SELECT — TOPIC DROPDOWN
       ========================================================= */

    if (selectField && selectToggle) {

        selectToggle.addEventListener(
            "click",
            function () {

                var isOpen =
                    selectField.classList.contains("open");

                selectField.classList.toggle("open");

                selectToggle.setAttribute(
                    "aria-expanded",
                    isOpen ? "false" : "true"
                );

            }
        );

        for (var o = 0; o < selectOptions.length; o++) {

            selectOptions[o].addEventListener(
                "click",
                function () {

                    for (var p = 0; p < selectOptions.length; p++) {
                        selectOptions[p].classList.remove("selected");
                    }

                    this.classList.add("selected");

                    var value = this.getAttribute("data-value");

                    if (selectValue) {
                        selectValue.textContent = value;
                    }

                    if (selectHiddenInput) {
                        selectHiddenInput.value = value;
                    }

                    selectField.classList.add("has-value");
                    selectField.classList.remove("open");

                    selectToggle.setAttribute(
                        "aria-expanded",
                        "false"
                    );

                }
            );

        }

        document.addEventListener(
            "click",
            function (event) {

                if (!selectField.contains(event.target)) {

                    selectField.classList.remove("open");

                    selectToggle.setAttribute(
                        "aria-expanded",
                        "false"
                    );

                }

            }
        );

    }


    /* =========================================================
       EMAIL VALIDATION
       ========================================================= */

    function isValidEmail(value) {

        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

    }


    if (emailField && emailFieldWrap) {

        emailField.addEventListener(
            "blur",
            function () {

                if (
                    emailField.value.length > 0 &&
                    !isValidEmail(emailField.value)
                ) {

                    emailFieldWrap.classList.add("field-invalid");

                } else {

                    emailFieldWrap.classList.remove("field-invalid");

                }

            }
        );

        emailField.addEventListener(
            "input",
            function () {

                emailFieldWrap.classList.remove("field-invalid");

            }
        );

    }


    /* =========================================================
       SUCCESS MODAL
       ========================================================= */

    function openSuccessModal() {

        if (!successModal) {
            return;
        }

        successModal.classList.add("active");

        document.body.classList.add("menu-open");

    }


    function closeSuccessModal() {

        if (!successModal) {
            return;
        }

        successModal.classList.remove("active");

        document.body.classList.remove("menu-open");

    }


    if (successClose) {

        successClose.addEventListener(
            "click",
            closeSuccessModal
        );

    }

    if (successModal) {

        successModal.addEventListener(
            "click",
            function (event) {

                if (event.target === successModal) {
                    closeSuccessModal();
                }

            }
        );

    }


    /* =========================================================
       CONTACT FORM SUBMIT
       ========================================================= */

    if (form) {

        form.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();

                if (
                    emailField &&
                    emailFieldWrap &&
                    emailField.value.length > 0 &&
                    !isValidEmail(emailField.value)
                ) {

                    emailFieldWrap.classList.add("field-invalid");
                    emailField.focus();

                    return;

                }

                var button =
                    form.querySelector(
                        ".submit-button"
                    );

                var label =
                    button ? button.querySelector(".submit-label") : null;

                if (button) {
                    button.disabled = true;
                }

                if (label) {
                    label.textContent = "SENDING...";
                }

                setTimeout(
                    function () {

                        if (label) {
                            label.textContent = "SEND MESSAGE";
                        }

                        if (button) {
                            button.disabled = false;
                        }

                        form.reset();

                        if (selectValue) {
                            selectValue.textContent =
                                "What can we help with?";
                        }

                        selectField && selectField.classList.remove("has-value");

                        for (var q = 0; q < selectOptions.length; q++) {
                            selectOptions[q].classList.remove("selected");
                        }

                        openSuccessModal();

                    },
                    900
                );

            }
        );

    }


    /* =========================================================
       INPUT FOCUS
       ========================================================= */

    for (
        var k = 0;
        k < inputs.length;
        k++
    ) {

        inputs[k].addEventListener(
            "focus",
            function () {

                this.classList.add(
                    "input-focused"
                );

            }
        );

        inputs[k].addEventListener(
            "blur",
            function () {

                this.classList.remove(
                    "input-focused"
                );

            }
        );

    }


    /* =========================================================
       SCROLL ANIMATIONS
       ========================================================= */

    /*
     * Reveal animations must not depend solely on the page-transition
     * timing. Cached pages and slow-loading assets can otherwise leave
     * the hero/footer content at opacity: 0 permanently.
     */
    function activateVisibleReveals() {

        for (var i = 0; i < revealElements.length; i++) {

            var element = revealElements[i];
            var rect = element.getBoundingClientRect();

            if (rect.top < window.innerHeight && rect.bottom > 0) {
                element.classList.add("active");
            }

        }

    }

    /*
     * The hero is above the fold and should never depend on an observer
     * callback. Activate it immediately; CSS also contains a failsafe
     * animation so the heading remains visible even if reveal timing is
     * delayed by the browser/cache.
     */
    var heroRevealElements = document.querySelectorAll(
        ".contact-hero .reveal-up, .contact-hero .reveal-line"
    );

    for (var h = 0; h < heroRevealElements.length; h++) {
        heroRevealElements[h].classList.add("active");
    }

    window.setTimeout(function () {
        for (var h = 0; h < heroRevealElements.length; h++) {
            heroRevealElements[h].classList.add("active");
        }
    }, 50);

    if (revealElements.length > 0) {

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

            for (var i = 0; i < revealElements.length; i++) {
                revealObserver.observe(revealElements[i]);
            }

        }

        requestAnimationFrame(function () {
            activateVisibleReveals();
        });

        window.addEventListener("load", function () {
            activateVisibleReveals();
        }, { once: true });

        window.addEventListener("resize", activateVisibleReveals);
        window.addEventListener("scroll", activateVisibleReveals, { passive: true });

    }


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
