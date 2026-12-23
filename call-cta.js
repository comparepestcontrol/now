(function () {
    var IVR_COPY = "Follow the brief automated prompt to enter your ZIP code and connect with a local pest control specialist.";
    var BAR_MAIN = "Call 844-609-3439";
    var BAR_NOTE = "Enter your ZIP at the prompt · 8am–6pm ET, Mon–Sat";
    var BAR_LABEL = "Call 844-609-3439. Enter your ZIP at the prompt. 8am to 6pm Eastern Time, Monday through Saturday.";
    var BAR_HTML =
        '<span class="mobile-call-bar-main">' + BAR_MAIN + "</span>" +
        '<span class="mobile-call-bar-note">' + BAR_NOTE + "</span>";

    function enhanceIvrCopy() {
        var nodes = document.querySelectorAll(".cta-ivr");
        for (var i = 0; i < nodes.length; i++) {
            nodes[i].textContent = IVR_COPY;
        }
    }

    function enhanceBar(bar) {
        bar.classList.add("is-enhanced");
        bar.setAttribute("aria-label", BAR_LABEL);
        bar.innerHTML = BAR_HTML;
    }

    function ensureStickyBar() {
        var bar = document.querySelector(".mobile-call-bar");
        if (!bar) {
            bar = document.createElement("a");
            bar.className = "mobile-call-bar";
            bar.href = "tel:+18446093439";
            document.body.appendChild(bar);
        }
        document.body.classList.add("has-mobile-call-bar");
        enhanceBar(bar);
    }

    function insertIvrAfterHours() {
        var hours = document.querySelectorAll(".cta-hours");
        for (var i = 0; i < hours.length; i++) {
            var hour = hours[i];
            var next = hour.nextElementSibling;
            if (next && next.classList.contains("cta-ivr")) continue;
            var note = document.createElement("p");
            note.className = "cta-ivr";
            note.textContent = IVR_COPY;
            hour.insertAdjacentElement("afterend", note);
        }
    }

    enhanceIvrCopy();
    insertIvrAfterHours();
    enhanceIvrCopy();
    ensureStickyBar();
})();
