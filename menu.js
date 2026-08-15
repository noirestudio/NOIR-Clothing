
/* ==========================================================
   NOIRÉ — SHARED MENU CONTROLLER
   One menu system for HOME / SHOP / ABOUT / CONTACT.
   ========================================================== */
(function () {
    "use strict";

    function init() {
        var overlay = document.getElementById("menu-overlay");
        var button = document.getElementById("menu-toggle");
        var close = document.getElementById("menu-close");
        if (!overlay || !button) return;

        var items = overlay.querySelectorAll(".noire-menu-item");
        var model = document.getElementById("menu-model-img");
        var transition = document.querySelector(".page-transition");
        var transitionTitle = document.querySelector(".transition-title");
        var transitionNumber = document.querySelector(".transition-number");

        var modelImages = [
            "images/jacket front.webp",
            "images/t shirt front.webp",
            "images/hoodie2 front.webp",
            "images/jacket2 front.webp"
        ];

        function splitLetters() {
            for (var i = 0; i < items.length; i++) {
                var word = items[i].querySelector(".noire-menu-word");
                if (!word || word.querySelector(".menu-letter")) continue;

                var text = word.getAttribute("data-text") || "";
                word.textContent = "";

                for (var c = 0; c < text.length; c++) {
                    var letter = document.createElement("span");
                    letter.className = "menu-letter";

                    var inner = document.createElement("span");
                    inner.className = "menu-letter-inner";
                    inner.style.transitionDelay = (c * 0.035) + "s";

                    var first = document.createElement("span");
                    var second = document.createElement("span");
                    first.textContent = text.charAt(c);
                    second.textContent = text.charAt(c);

                    inner.appendChild(first);
                    inner.appendChild(second);
                    letter.appendChild(inner);
                    word.appendChild(letter);
                }
            }
        }

        splitLetters();

        function setCurrentPage() {
            var current = (location.pathname.split("/").pop() || "index.html").toLowerCase();
            for (var i = 0; i < items.length; i++) {
                var href = (items[i].getAttribute("href") || "").split("?")[0].split("#")[0].toLowerCase();
                items[i].classList.toggle("current", href === current || (current === "" && href === "index.html"));
            }
        }
        setCurrentPage();

        function setOpen(open) {
            overlay.classList.toggle("active", open);
            document.body.classList.toggle("menu-open", open);
            button.classList.toggle("active", open);
            button.setAttribute("aria-expanded", open ? "true" : "false");
            button.setAttribute("aria-label", open ? "Close menu" : "Open menu");
            overlay.setAttribute("aria-hidden", open ? "false" : "true");
        }

        /* Capture phase blocks legacy page menu handlers. */
        button.addEventListener("click", function (event) {
            event.preventDefault();
            event.stopImmediatePropagation();
            setOpen(!overlay.classList.contains("active"));
        }, true);

        if (close) {
            close.addEventListener("click", function (event) {
                event.preventDefault();
                event.stopImmediatePropagation();
                setOpen(false);
            }, true);
        }

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape" && overlay.classList.contains("active")) {
                event.preventDefault();
                setOpen(false);
            }
        }, true);

        /* Hover model swaps, but the menu itself never shifts/crops. */
        for (var i = 0; i < items.length; i++) {
            (function (item, index) {
                item.addEventListener("mouseenter", function () {
                    if (!model || !modelImages[index]) return;
                    model.style.opacity = "0.55";
                    window.setTimeout(function () {
                        model.src = modelImages[index];
                        model.style.opacity = "1";
                    }, 100);
                });
            })(items[i], i);
        }

        /* Navigation: close menu first, then put the transition above it. */
        for (var j = 0; j < items.length; j++) {
            items[j].addEventListener("click", function (event) {
                event.preventDefault();
                event.stopImmediatePropagation();

                var href = this.getAttribute("href");
                if (!href) return;

                var page = this.getAttribute("data-page") || "";
                var number = this.getAttribute("data-number") || "";

                if (transitionTitle) transitionTitle.textContent = page;
                if (transitionNumber) transitionNumber.textContent = number;

                setOpen(false);

                if (!transition) {
                    window.location.href = href;
                    return;
                }

                /* Transition is explicitly above every menu layer. */
                transition.style.zIndex = "30000";
                transition.style.visibility = "visible";
                transition.style.pointerEvents = "none";
                transition.style.clipPath = "inset(100% 0 0 0)";

                var animation = transition.animate(
                    [
                        { clipPath: "inset(100% 0 0 0)" },
                        { clipPath: "inset(0 0 0 0)" }
                    ],
                    {
                        duration: 950,
                        easing: "cubic-bezier(.76,0,.24,1)",
                        fill: "forwards"
                    }
                );

                animation.finished.then(function () {
                    window.location.href = href;
                }).catch(function () {
                    window.location.href = href;
                });
            }, true);
        }

        /* Clicking empty overlay area closes it. */
        overlay.addEventListener("click", function (event) {
            if (event.target === overlay) setOpen(false);
        });

        /* Public helper for debugging / future components. */
        window.NoireMenu = { open: function(){ setOpen(true); }, close: function(){ setOpen(false); } };
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
