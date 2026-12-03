document.addEventListener("DOMContentLoaded", function () {
    var header = document.getElementById("siteHeader");
    var hero = document.querySelector(".hero");

    if (header) {
        if (!hero) {
            header.classList.add("is-scrolled");
        } else {
            var onScroll = function () {
                var trigger = Math.max(hero.offsetHeight * 0.55, 180);
                header.classList.toggle("is-scrolled", window.scrollY > trigger);
            };
            onScroll();
            window.addEventListener("scroll", onScroll, { passive: true });
            window.addEventListener("resize", onScroll);
        }
    }

    var reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                }
            });
        }, { threshold: 0.18 });
        reveals.forEach(function (el) { observer.observe(el); });
    } else {
        reveals.forEach(function (el) { el.classList.add("is-visible"); });
    }

    var motivoCards = document.querySelectorAll(".motivo-card");
    var closeMotivo = function (card) {
        card.classList.remove("is-flipped");
        card.setAttribute("aria-expanded", "false");
    };
    motivoCards.forEach(function (card) {
        card.addEventListener("click", function () {
            var open = card.classList.contains("is-flipped");
            motivoCards.forEach(closeMotivo);
            if (!open) {
                card.classList.add("is-flipped");
                card.setAttribute("aria-expanded", "true");
            }
        });
    });
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            motivoCards.forEach(closeMotivo);
        }
    });

    document.querySelectorAll('.nav-item.dropdown').forEach(function (item) {
        item.addEventListener('mouseenter', function () {
            var menu = item.querySelector('.dropdown-menu');
            if (menu) {
                item.classList.add('show');
                menu.classList.add('show');
                var toggle = item.querySelector('.dropdown-toggle');
                if (toggle) {
                    toggle.setAttribute('aria-expanded', 'true');
                }
            }
        });

        item.addEventListener('mouseleave', function () {
            var menu = item.querySelector('.dropdown-menu');
            if (menu) {
                item.classList.remove('show');
                menu.classList.remove('show');
                var toggle = item.querySelector('.dropdown-toggle');
                if (toggle) {
                    toggle.setAttribute('aria-expanded', 'false');
                }
            }
        });
    });

    var form = document.getElementById("contactoForm");
    if (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();
            var status = document.getElementById("contactoStatus");

            if (status) {
                if (!form.checkValidity()) {
                    status.hidden = false;
                    status.style.color = "#b42318";
                    status.textContent = "Complete todos los campos obligatorios antes de enviar su mensaje.";
                    form.reportValidity();
                    return;
                }

                var data = new FormData(form);
                var subject = "[Contacto web] " + data.get("asunto");
                var body = [
                    "Nombre: " + data.get("nombre"),
                    "Correo: " + data.get("correo"),
                    "Teléfono: " + (data.get("telefono") || "No indicado"),
                    "",
                    "Mensaje:",
                    data.get("mensaje")
                ].join("\n");
                window.location.href = "mailto:contacto@iebillinghurst.edu.pe?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
                status.hidden = false;
                status.style.color = "#1e7f3a";
                status.textContent = "Se abrió tu aplicación de correo con el mensaje preparado. Revísalo y pulsa Enviar.";
            }
        });
    }
});
