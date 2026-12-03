/* ==========================================================================
   Kelsbridge Community Wellbeing Hub — shared site behaviour
   --------------------------------------------------------------------------
   Everything in this file is progressive enhancement: the HTML is already
   readable and navigable without JavaScript. This file only adds the
   interactive layers (menu, accordion, filters, calendar, form checks).
   ========================================================================== */

(function (window, document) {
  "use strict";

  var HUB = window.HUB || {};

  /* ----------------------------------------------------------------------
     Small utilities
     ---------------------------------------------------------------------- */

  function $(selector, scope) {
    return (scope || document).querySelector(selector);
  }

  function $$(selector, scope) {
    return Array.prototype.slice.call((scope || document).querySelectorAll(selector));
  }

  /* Polite announcement for screen-reader users */
  function announce(message, politeness) {
    var region = $("[data-live='" + (politeness || "polite") + "']");
    if (!region) return;
    region.textContent = "";
    // A short delay makes repeat messages announce reliably
    window.setTimeout(function () { region.textContent = message; }, 60);
  }

  function pluralise(count, single, many) {
    return count + " " + (count === 1 ? single : (many || single + "s"));
  }

  /* ----------------------------------------------------------------------
     1. Current year in the footer
     ---------------------------------------------------------------------- */

  $$("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  // Highlight today's row in the opening times table (homepage)
  var todayRow = document.querySelector('.hours tr[data-day="' + new Date().getDay() + '"]');
  if (todayRow) {
    todayRow.classList.add("is-today");
    todayRow.querySelector("th").textContent += " (today)";
  }

  /* ----------------------------------------------------------------------
     2. Mobile navigation
     ---------------------------------------------------------------------- */

  function initNavigation() {
    var toggle = $("[data-nav-toggle]");
    var nav = $("#primary-nav");
    if (!toggle || !nav) return;

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", String(open));
      nav.setAttribute("data-open", String(open));
    }

    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    // Escape closes the menu and returns focus to the button
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });

    // Clicking a link closes the panel (the page is about to change anyway)
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setOpen(false);
    });

    // Reset state if the viewport grows past the mobile breakpoint
    var desktop = window.matchMedia("(min-width: 1025px)");
    var onChange = function (event) {
      if (event.matches) setOpen(false);
    };
    if (desktop.addEventListener) desktop.addEventListener("change", onChange);
    else if (desktop.addListener) desktop.addListener(onChange);
  }

  /* ----------------------------------------------------------------------
     3. Mark the current page in the navigation
     ---------------------------------------------------------------------- */

  function initCurrentPage() {
    var file = window.location.pathname.split("/").pop() || "index.html";

    $$("#primary-nav a[href]").forEach(function (link) {
      var target = link.getAttribute("href").split("#")[0];
      if (target === file) link.setAttribute("aria-current", "page");
    });
  }

  /* ----------------------------------------------------------------------
     4. Accordion (single-open, keyboard accessible)
     ---------------------------------------------------------------------- */

  function initAccordions() {
    $$("[data-accordion]").forEach(function (accordion) {
      var triggers = $$(".accordion__trigger", accordion);

      triggers.forEach(function (trigger) {
        trigger.addEventListener("click", function () {
          var isOpen = trigger.getAttribute("aria-expanded") === "true";

          // Close every panel first: one open section at a time keeps the
          // directory scannable on small screens.
          triggers.forEach(function (other) {
            other.setAttribute("aria-expanded", "false");
            var panel = document.getElementById(other.getAttribute("aria-controls"));
            if (panel) panel.hidden = true;
          });

          if (!isOpen) {
            trigger.setAttribute("aria-expanded", "true");
            var panel = document.getElementById(trigger.getAttribute("aria-controls"));
            if (panel) panel.hidden = false;
          }
        });
      });

      // Deep links such as services.html#mental-health should open that section,
      // otherwise the visitor lands on a collapsed heading with no context.
      var openFromHash = function () {
        var id = window.location.hash.replace("#", "");
        if (!id) return;
        var target = document.getElementById(id);
        if (!target || !accordion.contains(target)) return;
        if (!target.classList.contains("accordion__item")) return;

        var trigger = $(".accordion__trigger", target);
        if (trigger && trigger.getAttribute("aria-expanded") !== "true") trigger.click();
      };

      openFromHash();
      window.addEventListener("hashchange", openFromHash);
    });
  }

  /* ----------------------------------------------------------------------
     5. Service directory filter (chips + accordion items)
     ---------------------------------------------------------------------- */

  function initServiceFilter() {
    var chips = $("[data-service-filters]");
    var items = $$("[data-service-item]");
    var empty = $("[data-service-empty]");
    if (!chips || !items.length) return;

    var countEl = $("[data-service-count]");

    function apply(cat) {
      var shown = 0;

      items.forEach(function (item) {
        var match = cat === "all" || item.getAttribute("data-cat") === cat;
        item.hidden = !match;
        if (match) shown++;

        // A hidden section must never stay expanded
        if (!match) {
          var trigger = $(".accordion__trigger", item);
          var panel = trigger ? document.getElementById(trigger.getAttribute("aria-controls")) : null;
          if (trigger) trigger.setAttribute("aria-expanded", "false");
          if (panel) panel.hidden = true;
        }
      });

      if (empty) empty.hidden = shown !== 0;
      if (countEl) countEl.textContent = pluralise(shown, "service");
      announce("Showing " + pluralise(shown, "service") + ".");
    }

    $$("button", chips).forEach(function (chip) {
      chip.addEventListener("click", function () {
        $$("button", chips).forEach(function (other) {
          other.setAttribute("aria-pressed", String(other === chip));
        });
        apply(chip.getAttribute("data-cat"));
      });
    });

    apply("all");
  }

  /* ----------------------------------------------------------------------
     6. Event rows — one builder shared by the events page and the homepage
     ---------------------------------------------------------------------- */

  function buildEventRow(event, isFeatured) {
    var item = document.createElement("li");
    item.className = "event" + (isFeatured ? " event--featured" : "");
    item.setAttribute("data-cat", event.category); // category colour (see CSS)

    var date = document.createElement("div");
    date.className = "event__date";

    var month = document.createElement("span");
    month.className = "event__month";
    month.textContent = event.start.toLocaleDateString("en-GB", { month: "short" });

    var day = document.createElement("span");
    day.className = "event__day";
    day.textContent = String(event.start.getDate());

    date.appendChild(month);
    date.appendChild(day);

    var body = document.createElement("div");
    body.className = "event__body";

    var heading = document.createElement("h3");
    var link = document.createElement("a");
    link.href = "booking.html?event=" + encodeURIComponent(event.id);
    link.textContent = event.title;
    heading.appendChild(link);

    var meta = document.createElement("p");
    meta.className = "meta";

    var time = document.createElement("span");
    time.className = "meta__item";
    time.textContent = HUB.formatTimeRange(event.start, event.end);

    var place = document.createElement("span");
    place.className = "meta__item";
    place.textContent = event.venue;

    var badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = HUB.categoryLabel(event.category);

    meta.appendChild(time);
    meta.appendChild(place);
    meta.appendChild(badge);

    var summary = document.createElement("p");
    summary.className = "event__summary";
    summary.textContent = event.summary;

    body.appendChild(heading);
    body.appendChild(meta);
    body.appendChild(summary);

    var action = document.createElement("div");
    action.className = "event__action";

    var cta = document.createElement("a");
    cta.className = "btn btn--secondary";
    cta.href = "booking.html?event=" + encodeURIComponent(event.id);
    cta.textContent = "Book a place";
    cta.setAttribute("aria-label", "Book a place: " + event.title + ", " + HUB.formatDateShort(event.start));
    action.appendChild(cta);

    item.appendChild(date);
    item.appendChild(body);
    item.appendChild(action);

    return item;
  }

  /* ----------------------------------------------------------------------
     7. Homepage: next few events
     ---------------------------------------------------------------------- */

  function initUpcoming() {
    var list = $("[data-upcoming]");
    if (!list || !HUB.events) return;

    var limit = Number(list.getAttribute("data-limit")) || 3;
    list.innerHTML = ""; // remove the "Loading..." placeholder

    HUB.events.slice(0, limit).forEach(function (event) {
      list.appendChild(buildEventRow(event, false));
    });
  }

  /* ----------------------------------------------------------------------
     8. Events page: calendar + filtered list
     ---------------------------------------------------------------------- */

  function initEventsPage() {
    var calendar = $("[data-calendar]");
    var list = $("[data-event-list]");
    if (!calendar || !list || !HUB.events) return;

    var titleEl = $("[data-cal-title]", calendar);
    var gridEl = $("[data-cal-grid]", calendar);
    var prevBtn = $("[data-cal-prev]", calendar);
    var nextBtn = $("[data-cal-next]", calendar);
    var resetBtn = $("[data-cal-reset]");
    var countEl = $("[data-event-count]");
    var emptyEl = $("[data-event-empty]");
    var chips = $("[data-event-filters]");

    var selectedKey = null;
    var activeCat = "all";

    // Always open on the month of the first event, so the calendar is never empty
    var view = new Date(HUB.events[0].start.getFullYear(), HUB.events[0].start.getMonth(), 1);

    function eventsInMonth(year, month) {
      return HUB.events.filter(function (event) {
        return event.start.getFullYear() === year && event.start.getMonth() === month;
      });
    }

    function eventsFor(key) {
      return HUB.events.filter(function (event) { return HUB.dateKey(event.start) === key; });
    }

    function matchesCat(event) {
      return activeCat === "all" || event.category === activeCat;
    }

    /* --- Calendar grid ------------------------------------------------- */

    function renderCalendar() {
      var year = view.getFullYear();
      var month = view.getMonth();

      titleEl.textContent = HUB.formatMonthYear(view);
      gridEl.innerHTML = "";

      var firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7; // Monday-first
      var daysInMonth = new Date(year, month + 1, 0).getDate();
      var fragment = document.createDocumentFragment();

      // Leading blanks keep the weekday columns aligned
      for (var blank = 0; blank < firstWeekday; blank++) {
        var pad = document.createElement("div");
        pad.className = "calendar__day calendar__day--empty";
        pad.setAttribute("aria-hidden", "true");
        fragment.appendChild(pad);
      }

      for (var day = 1; day <= daysInMonth; day++) {
        var date = new Date(year, month, day);
        var key = HUB.dateKey(date);
        var dayEvents = eventsFor(key);

        if (dayEvents.length === 0) {
          // Plain, non-focusable cell: keeps the tab order short
          var cell = document.createElement("div");
          cell.className = "calendar__day";
          cell.textContent = String(day);
          fragment.appendChild(cell);
          continue;
        }

        var button = document.createElement("button");
        button.type = "button";
        button.className = "calendar__day";
        button.textContent = String(day);
        button.setAttribute("data-day", key);
        button.setAttribute("aria-pressed", String(key === selectedKey));
        button.setAttribute(
          "aria-label",
          day + " " + HUB.formatMonthYear(date) + ", " + pluralise(dayEvents.length, "event")
        );
        fragment.appendChild(button);
      }

      gridEl.appendChild(fragment);
    }

    /* --- Event list ---------------------------------------------------- */

    function renderList() {
      var events = HUB.events.filter(function (event) {
        var dateMatch = !selectedKey || HUB.dateKey(event.start) === selectedKey;
        return dateMatch && matchesCat(event);
      });

      list.innerHTML = "";

      if (events.length === 0) {
        if (emptyEl) emptyEl.hidden = false;
        if (countEl) countEl.textContent = "No events match this filter";
        return;
      }

      if (emptyEl) emptyEl.hidden = true;

      events.forEach(function (event) {
        list.appendChild(buildEventRow(event, event.featured && !selectedKey));
      });

      if (countEl) {
        var label = pluralise(events.length, "event");
        if (selectedKey) label += " on " + HUB.formatDateLong(new Date(selectedKey + "T12:00:00"));
        countEl.textContent = label;
      }
    }

    /* --- Wire everything up -------------------------------------------- */

    function refresh(announceChange) {
      renderCalendar();
      renderList();
      if (announceChange) {
        var monthEvents = eventsInMonth(view.getFullYear(), view.getMonth());
        announce(HUB.formatMonthYear(view) + ", " + pluralise(monthEvents.length, "event") + " scheduled.");
      }
    }

    gridEl.addEventListener("click", function (event) {
      var button = event.target.closest("button[data-day]");
      if (!button || !gridEl.contains(button)) return;

      var key = button.getAttribute("data-day");
      selectedKey = selectedKey === key ? null : key;

      renderCalendar();
      renderList();

      if (selectedKey) {
        announce("Showing events on " + HUB.formatDateLong(new Date(key + "T12:00:00")) + ".");
      } else {
        announce("Date filter cleared. Showing all events this month and beyond.");
      }
    });

    prevBtn.addEventListener("click", function () {
      view = new Date(view.getFullYear(), view.getMonth() - 1, 1);
      selectedKey = null;
      refresh(true);
    });

    nextBtn.addEventListener("click", function () {
      view = new Date(view.getFullYear(), view.getMonth() + 1, 1);
      selectedKey = null;
      refresh(true);
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        selectedKey = null;
        activeCat = "all";
        if (chips) {
          $$("button", chips).forEach(function (chip) {
            chip.setAttribute("aria-pressed", String(chip.getAttribute("data-cat") === "all"));
          });
        }
        renderCalendar();
        renderList();
        announce("Filters cleared. Showing all events.");
      });
    }

    if (chips) {
      $$("button", chips).forEach(function (chip) {
        chip.addEventListener("click", function () {
          activeCat = chip.getAttribute("data-cat");
          $$("button", chips).forEach(function (other) {
            other.setAttribute("aria-pressed", String(other === chip));
          });
          renderList();
          announce("Showing " + (activeCat === "all" ? "all events" : HUB.categoryLabel(activeCat) + " events") + ".");
        });
      });
    }

    refresh(false);
  }

  /* ----------------------------------------------------------------------
     9. Contact form: inline validation with helpful messages
     ---------------------------------------------------------------------- */

  function initContactForm() {
    var form = $("[data-contact-form]");
    if (!form) return;

    var success = $("[data-contact-success]");
    var nameField = $("#contact-name");

    function setError(field, message) {
      var errorEl = document.getElementById(field.id + "-error");
      field.setAttribute("aria-invalid", "true");
      if (errorEl) {
        errorEl.textContent = message;
        errorEl.hidden = false;
      }
    }

    function clearError(field) {
      var errorEl = document.getElementById(field.id + "-error");
      field.removeAttribute("aria-invalid");
      if (errorEl) {
        errorEl.textContent = "";
        errorEl.hidden = true;
      }
    }

    function validate() {
      var errors = [];

      var name = $("#contact-name");
      var email = $("#contact-email");
      var topic = $("#contact-topic");
      var message = $("#contact-message");
      var consent = $("#contact-consent");
      var phone = $("#contact-phone");

      [name, email, topic, message, phone, consent].forEach(function (field) {
        if (field) clearError(field);
      });

      if (!name.value.trim() || name.value.trim().length < 2) {
        setError(name, "Enter your name so we know who to reply to.");
        errors.push(name);
      }

      if (!email.value.trim()) {
        setError(email, "Enter an email address or phone number so we can reply.");
        errors.push(email);
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) {
        setError(email, "That email address does not look right. Check for typos.");
        errors.push(email);
      }

      if (phone.value.trim() && !/^[0-9 +()-]{7,20}$/.test(phone.value.trim())) {
        setError(phone, "Use numbers only, for example 01632 960123.");
        errors.push(phone);
      }

      if (!topic.value) {
        setError(topic, "Choose what your message is about.");
        errors.push(topic);
      }

      if (!message.value.trim() || message.value.trim().length < 10) {
        setError(message, "Tell us a little more — at least 10 characters.");
        errors.push(message);
      }

      if (!consent.checked) {
        setError(consent, "Please confirm you are happy for us to contact you.");
        errors.push(consent);
      }

      return errors;
    }

    // Clear a field's error as soon as the person starts fixing it
    $$("input, select, textarea", form).forEach(function (field) {
      field.addEventListener("input", function () { clearError(field); });
      field.addEventListener("change", function () { clearError(field); });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var errors = validate();

      if (errors.length) {
        announce("There " + (errors.length === 1 ? "is 1 problem" : "are " + errors.length + " problems") + " with the form. Please check the highlighted fields.", "assertive");
        errors[0].focus();
        return;
      }

      var firstName = nameField.value.trim().split(" ")[0];
      var target = success ? $("[data-success-name]", success) : null;
      if (target) target.textContent = firstName;
      if (success) {
        success.hidden = false;
        form.hidden = true;
        success.focus();
      }
      announce("Message sent. Thank you, " + firstName + ".");
    });
  }

  /* ----------------------------------------------------------------------
     10. Boot
     ---------------------------------------------------------------------- */

  function init() {
    initNavigation();
    initCurrentPage();
    initAccordions();
    initServiceFilter();
    initUpcoming();
    initEventsPage();
    initContactForm();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})(window, document);
