/* ==========================================================================
   Kelsbridge Community Wellbeing Hub — multi-step booking wizard
   --------------------------------------------------------------------------
   Three steps: choose an event -> your details -> check & confirm.
   Each step is validated before the person can move forward, errors are
   announced politely, and the final summary is built from live form data
   (so it can never drift from what was entered).
   ========================================================================== */

(function (window, document) {
  "use strict";

  var HUB = window.HUB || {};

  function $(selector, scope) {
    return (scope || document).querySelector(selector);
  }

  function $$(selector, scope) {
    return Array.prototype.slice.call((scope || document).querySelectorAll(selector));
  }

  function announce(message) {
    var region = $("[data-live='polite']");
    if (!region) return;
    region.textContent = "";
    window.setTimeout(function () { region.textContent = message; }, 60);
  }

  function initBooking() {
    var wizard = $("[data-wizard]");
    if (!wizard) return;

    var form = $("#booking-form");
    var stepsBar = $("[data-steps]", wizard);
    var panels = $$("[data-panel]", wizard);
    var prevBtn = $("[data-prev]", wizard);
    var nextBtn = $("[data-next]", wizard);
    var submitBtn = $("[data-submit]", wizard);
    var confirmation = $("[data-confirmation]", wizard);

    var current = 1;
    var total = panels.length;

    /* --- Error helpers ------------------------------------------------- */

    function setError(field, message) {
      if (!field) return;
      field.setAttribute("aria-invalid", "true");
      var errorEl = document.getElementById(field.id + "-error");
      if (errorEl) {
        errorEl.textContent = message;
        errorEl.hidden = false;
      }
    }

    function clearError(field) {
      if (!field) return;
      field.removeAttribute("aria-invalid");
      var errorEl = document.getElementById(field.id + "-error");
      if (errorEl) {
        errorEl.textContent = "";
        errorEl.hidden = true;
      }
    }

    function clearAllErrors() {
      $$("[aria-invalid='true']", form).forEach(clearError);
    }

    /* --- Validation ---------------------------------------------------- */

    var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    var PHONE = /^[0-9 +()-]{7,20}$/;
    var POSTCODE = /^[A-Za-z]{1,2}\d[A-Za-z\d]?\s*\d[A-Za-z]{2}$/;

    function selectedEventId() {
      var checked = $("input[name='event']:checked", form);
      return checked ? checked.value : "";
    }

    function selectedEvent() {
      var id = selectedEventId();
      return HUB.events ? HUB.events.filter(function (event) { return event.id === id; })[0] : null;
    }

    function validateStep(step) {
      var errors = [];

      if (step === 1) {
        var radios = $$("input[name='event']", form);
        var box = $("#event-error");

        radios.forEach(clearError);
        if (box) { box.hidden = true; box.textContent = ""; }

        if (!selectedEventId()) {
          radios.forEach(function (radio) { radio.setAttribute("aria-invalid", "true"); });
          if (box) { box.textContent = "Choose one event to book a place on."; box.hidden = false; }
          errors.push(radios[0]);
        }
      }

      if (step === 2) {
        var first = $("#booking-first-name");
        var last = $("#booking-last-name");
        var email = $("#booking-email");
        var phone = $("#booking-phone");
        var postcode = $("#booking-postcode");
        var places = $("#booking-places");

        [first, last, email, phone, postcode, places].forEach(clearError);

        if (!first.value.trim()) {
          setError(first, "Enter your first name.");
          errors.push(first);
        }

        if (!last.value.trim()) {
          setError(last, "Enter your last name.");
          errors.push(last);
        }

        if (!email.value.trim()) {
          setError(email, "Enter an email address so we can send your confirmation.");
          errors.push(email);
        } else if (!EMAIL.test(email.value.trim())) {
          setError(email, "That email address does not look right. Check for typos.");
          errors.push(email);
        }

        if (phone.value.trim() && !PHONE.test(phone.value.trim())) {
          setError(phone, "Use numbers and spaces only, for example 01632 960123.");
          errors.push(phone);
        }

        if (postcode.value.trim() && !POSTCODE.test(postcode.value.trim())) {
          setError(postcode, "That postcode does not look right. For example KB1 4AB.");
          errors.push(postcode);
        }

        if (!places.value) {
          setError(places, "Choose how many places you need.");
          errors.push(places);
        }
      }

      if (step === 3) {
        var consent = $("#booking-consent");
        clearError(consent);
        if (!consent.checked) {
          setError(consent, "Please confirm you are happy for us to contact you about this booking.");
          errors.push(consent);
        }
      }

      return errors;
    }

    /* --- Moving between steps ------------------------------------------ */

    function setStep(step, focusHeading) {
      current = step;

      panels.forEach(function (panel) {
        panel.hidden = Number(panel.getAttribute("data-panel")) !== step;
      });

      $$("li", stepsBar).forEach(function (item) {
        var index = Number(item.getAttribute("data-step"));
        var state = index === step ? "current" : (index < step ? "done" : "upcoming");
        item.setAttribute("data-state", state);
        if (index === step) item.setAttribute("aria-current", "step");
        else item.removeAttribute("aria-current");
      });

      prevBtn.hidden = step === 1;
      nextBtn.hidden = step === total;
      submitBtn.hidden = step !== total;

      if (step === total) buildSummary();

      if (focusHeading) {
        var heading = $("h2", panels[step - 1]);
        if (heading) {
          heading.setAttribute("tabindex", "-1");
          heading.focus();
        }
        announce("Step " + step + " of " + total + ".");
      }
    }

    function goForward() {
      var errors = validateStep(current);

      if (errors.length) {
        announce("There is a problem with this step. Please check the highlighted field.", "assertive");
        if (errors[0]) errors[0].focus();
        return;
      }

      clearAllErrors();
      setStep(current + 1, true);
    }

    /* --- Summary ------------------------------------------------------- */

    function setText(selector, value) {
      var el = $(selector, wizard);
      if (el) el.textContent = value || "Not provided";
    }

    function buildSummary() {
      var event = selectedEvent();
      var first = $("#booking-first-name").value.trim();
      var last = $("#booking-last-name").value.trim();
      var age = $("#booking-age");
      var access = $$("input[name='access']:checked", form).map(function (box) {
        return box.getAttribute("data-label") || box.value;
      });
      var notes = $("#booking-notes").value.trim();

      setText("[data-summary-event]", event ? event.title : "No event chosen");
      setText("[data-summary-when]", event ? HUB.formatWhen(event) : "");
      setText("[data-summary-where]", event ? event.venue + ", " + event.address : "");
      setText("[data-summary-name]", (first + " " + last).trim());
      setText("[data-summary-email]", $("#booking-email").value.trim());
      setText("[data-summary-phone]", $("#booking-phone").value.trim());
      setText("[data-summary-places]", $("#booking-places").value);
      setText("[data-summary-age]", age.options[age.selectedIndex].text);
      setText("[data-summary-access]", access.length ? access.join(", ") : "No additional requirements");
      setText("[data-summary-notes]", notes);
    }

    /* --- Submission ---------------------------------------------------- */

    function reference() {
      var alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
      var code = "";
      for (var i = 0; i < 6; i++) {
        code += alphabet.charAt(Math.floor(Math.random() * alphabet.length));
      }
      return "BF-" + code;
    }

    function submitBooking() {
      var errors = validateStep(3);
      if (errors.length) {
        announce("Please confirm you are happy for us to contact you.", "assertive");
        if (errors[0]) errors[0].focus();
        return;
      }

      var event = selectedEvent();
      var first = $("#booking-first-name").value.trim();

      setText("[data-confirm-name]", first);
      setText("[data-confirm-event]", event ? event.title : "");
      setText("[data-confirm-when]", event ? HUB.formatWhen(event) : "");
      setText("[data-confirm-ref]", reference());

      form.hidden = true;
      stepsBar.hidden = true;
      confirmation.hidden = false;
      confirmation.focus();
      announce("Booking complete. A confirmation has been sent by email.");

      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    /* --- Events -------------------------------------------------------- */

    prevBtn.addEventListener("click", function () {
      if (current > 1) setStep(current - 1, true);
    });

    nextBtn.addEventListener("click", goForward);

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      submitBooking();
    });

    // Do not submit when someone presses Enter inside a text input on step 2
    form.addEventListener("keydown", function (event) {
      var isTextInput = event.target.matches("input:not([type='radio']):not([type='checkbox'])");
      if (event.key === "Enter" && isTextInput && current < total) {
        event.preventDefault();
        goForward();
      }
    });

    $$("input, select, textarea", form).forEach(function (field) {
      var listener = function () { clearError(field); };
      field.addEventListener("input", listener);
      field.addEventListener("change", listener);
    });

    /* --- Event options -------------------------------------------------
       Built from the shared data file so the dates here can never fall out
       of step with the events page.
       ------------------------------------------------------------------ */

    function renderEventOptions() {
      var container = $("[data-event-options]", form);
      if (!container || !HUB.events) return;

      container.innerHTML = "";

      HUB.events.forEach(function (event) {
        var label = document.createElement("label");
        label.className = "radio-card";

        var input = document.createElement("input");
        input.type = "radio";
        input.name = "event";
        input.value = event.id;

        var text = document.createElement("span");

        var title = document.createElement("span");
        title.className = "radio-card__title";
        title.textContent = event.title;

        var meta = document.createElement("span");
        meta.className = "radio-card__meta";
        meta.textContent =
          HUB.formatDateShort(event.start) + ", " +
          HUB.formatTimeRange(event.start, event.end) + " · " +
          event.venue + " · " + event.places + " places";

        // Visual reassurance only: the radio already announces its checked state
        var badge = document.createElement("span");
        badge.className = "badge radio-card__badge";
        badge.setAttribute("aria-hidden", "true");
        badge.textContent = "Selected";

        text.appendChild(title);
        text.appendChild(meta);
        text.appendChild(badge);

        label.appendChild(input);
        label.appendChild(text);
        container.appendChild(label);
      });
    }

    /* --- Preselect an event from the URL (?event=slug) ----------------- */

    function preselectFromUrl() {
      var params = new URLSearchParams(window.location.search);
      var wanted = params.get("event");
      if (!wanted) return;

      var radio = $('#booking-form input[name="event"][value="' + wanted.replace(/["\\]/g, "") + '"]');
      if (radio) radio.checked = true;
    }

    renderEventOptions();
    preselectFromUrl();
    setStep(1, false);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initBooking);
  } else {
    initBooking();
  }
})(window, document);
