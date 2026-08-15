document.addEventListener("DOMContentLoaded", function () {

    var menuButton = document.querySelector("#menu-toggle");
    var menuOverlay = document.querySelector("#menu-overlay");
    var pageTransition = document.querySelector(".page-transition");
    var revealElements = document.querySelectorAll(".reveal-up, .reveal-left, .reveal-right, .reveal-scale, .reveal-image, .reveal-line");
    var isTransitioning = false;

    function cancelTransition() {
        if (!pageTransition) return;
        var animations = pageTransition.getAnimations ? pageTransition.getAnimations() : [];
        for (var i = 0; i < animations.length; i++) animations[i].cancel();
        pageTransition.style.animation = "none";
        pageTransition.style.visibility = "hidden";
        pageTransition.style.pointerEvents = "none";
        pageTransition.style.clipPath = "inset(0 0 100% 0)";
    }

    function revealPage() {
        if (!pageTransition) return;
        cancelTransition();
        pageTransition.style.visibility = "visible";
        pageTransition.style.clipPath = "inset(0)";
        requestAnimationFrame(function () {
            var animation = pageTransition.animate(
                [{ clipPath: "inset(0)" }, { clipPath: "inset(0 0 100% 0)" }],
                { duration: 1050, easing: "cubic-bezier(.76,0,.24,1)", fill: "forwards" }
            );
            animation.finished.then(function () {
                pageTransition.style.visibility = "hidden";
                pageTransition.style.pointerEvents = "none";
                pageTransition.style.clipPath = "inset(0 0 100% 0)";
            }).catch(function () { cancelTransition(); });
        });
    }

    function navigate(link) {
        if (isTransitioning) return;
        var href = link.getAttribute("href");
        if (!href || href === "#" || href.indexOf("mailto:") === 0 || href.indexOf("http") === 0 || link.hasAttribute("target")) return;
        isTransitioning = true;
        if (menuOverlay) menuOverlay.classList.remove("active");
        document.body.classList.remove("menu-open");
        if (menuButton) menuButton.classList.remove("active");
        if (!pageTransition) { window.location.href = href; return; }
        pageTransition.style.visibility = "visible";
        pageTransition.style.pointerEvents = "none";
        pageTransition.style.clipPath = "inset(0 0 100% 0)";
        pageTransition.animate(
            [{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0)" }],
            { duration: 900, easing: "cubic-bezier(.76,0,.24,1)", fill: "forwards" }
        ).finished.then(function () { window.location.href = href; }).catch(function () { window.location.href = href; });
    }

    if (menuButton && menuOverlay) {
        menuButton.addEventListener("click", function () {
            var open = menuOverlay.classList.toggle("active");
            document.body.classList.toggle("menu-open", open);
            menuButton.classList.toggle("active", open);
            menuButton.setAttribute("aria-expanded", open ? "true" : "false");
            menuOverlay.setAttribute("aria-hidden", open ? "false" : "true");
        });
    }

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && menuOverlay && menuOverlay.classList.contains("active")) {
            menuOverlay.classList.remove("active");
            document.body.classList.remove("menu-open");
            if (menuButton) {
                menuButton.classList.remove("active");
                menuButton.setAttribute("aria-expanded", "false");
            }
            menuOverlay.setAttribute("aria-hidden", "true");
        }
    });

    var links = document.querySelectorAll("a");
    for (var l = 0; l < links.length; l++) links[l].addEventListener("click", function (e) {
        var href = this.getAttribute("href") || "";
        if (!href || href === "#" || href.indexOf("mailto:") === 0 || href.indexOf("http") === 0 || this.hasAttribute("target")) return;
        e.preventDefault();
        navigate(this);
    });

    (function initMenu() {
        var overlay = menuOverlay;
        var button = menuButton;
        var items = document.querySelectorAll("#menu-overlay .menu-item");
        var model = document.querySelector("#menu-model-img");
        if (!overlay || !button) return;
        var pageName = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
        var modelImages = ["images/jacket front.webp", "images/t shirt front.webp", "images/hoodie2 front.webp", "images/jacket2 front.webp"];
        for (var i = 0; i < items.length; i++) {
            var href = (items[i].getAttribute("href") || "").toLowerCase().split("?")[0].split("#")[0];
            if (href === pageName) items[i].classList.add("current");
            var text = items[i].querySelector(".menu-item-text");
            if (text && !text.querySelector(".menu-letter")) {
                var word = text.getAttribute("data-text") || "";
                text.textContent = "";
                for (var c = 0; c < word.length; c++) {
                    var letter = document.createElement("span");
                    letter.className = "menu-letter";
                    var inner = document.createElement("span"); inner.className = "menu-letter-inner"; inner.style.transitionDelay = (c * .035) + "s";
                    var a = document.createElement("span"); var b = document.createElement("span");
                    var ch = word[c] === " " ? "\u00a0" : word[c]; a.textContent = ch; b.textContent = ch;
                    inner.appendChild(a); inner.appendChild(b); letter.appendChild(inner); text.appendChild(letter);
                }
            }
            (function (item, index) {
                item.addEventListener("mouseenter", function () {
                    if (!model) return;
                    model.style.opacity = ".45";
                    setTimeout(function () { model.src = modelImages[index] || modelImages[0]; model.style.opacity = "1"; }, 90);
                });
            })(items[i], i);
        }
        overlay.addEventListener("click", function (e) {
            if (e.target !== overlay) return;
            overlay.classList.remove("active"); document.body.classList.remove("menu-open"); button.classList.remove("active");
            button.setAttribute("aria-expanded", "false"); overlay.setAttribute("aria-hidden", "true");
        });
    })();

    function activateVisibleReveals() {
        for (var i = 0; i < revealElements.length; i++) {
            var rect = revealElements[i].getBoundingClientRect();
            if (rect.top < window.innerHeight * .95) revealElements[i].classList.add("active");
        }
    }

    if (revealElements.length) {
        if ("IntersectionObserver" in window) {
            var observer = new IntersectionObserver(function (entries, obs) {
                for (var i = 0; i < entries.length; i++) if (entries[i].isIntersecting) { entries[i].target.classList.add("active"); obs.unobserve(entries[i].target); }
            }, { rootMargin: "0px 0px -10% 0px" });
            for (var r = 0; r < revealElements.length; r++) observer.observe(revealElements[r]);
        }
        activateVisibleReveals();
        setTimeout(activateVisibleReveals, 120);
        window.addEventListener("scroll", activateVisibleReveals, { passive: true });
    }

    revealPage();
    setTimeout(cancelTransition, 1800);
});
