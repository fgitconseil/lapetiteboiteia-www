// @ts-check
// "Comment ça se passe": the diagram (`[data-flow]`). Simplified from the
// earlier central-hub animation: no path drawing, no loop.
//
// Rows (`[data-flow-row]`) are revealed once, one after the other, as the
// reader scrolls to them: the sentence, then the link and its label, then the
// answer (the timing lives in global.css). The last row is the « Décider »
// beat, where the three answers agree.
//
// Loaded WITHOUT `defer`, in <head>, on purpose: the hidden state only exists
// under `html[data-flux]`, and setting that attribute before first paint keeps
// the rows from showing then disappearing. Without JavaScript, without
// IntersectionObserver, or under `prefers-reduced-motion`, the attribute is
// never set: every row and the final beat stay visible, with no animation.
// Any error removes the attribute, so the diagram can never stay hidden.
//
// No copy here: every visible text lives in the page. The script only sets
// `data-shown` on rows.
(function () {
  "use strict";

  /** Time between two rows, in milliseconds; longer after the final row's start. */
  var STEP_MS = 1400;

  var root = document.documentElement;

  if (
    !("IntersectionObserver" in window) ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  root.setAttribute("data-flux", "");

  function giveUp() {
    root.removeAttribute("data-flux");
  }

  /** @param {Element} flow */
  function setup(flow) {
    var rows = Array.prototype.slice.call(flow.querySelectorAll("[data-flow-row]"));
    if (rows.length === 0) {
      return;
    }

    var next = 0;
    var target = -1;
    var busy = false;

    function pump() {
      if (busy || next > target || next >= rows.length) {
        return;
      }
      /** @type {Element} */
      var row = rows[next];
      row.setAttribute("data-shown", "");
      next += 1;
      busy = true;
      window.setTimeout(function () {
        busy = false;
        pump();
      }, STEP_MS);
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) {
            return;
          }
          target = Math.max(target, rows.indexOf(entry.target));
          observer.unobserve(entry.target);
        });
        if (target >= rows.length - 1) {
          observer.disconnect();
        }
        pump();
      },
      { rootMargin: "0px 0px -15% 0px", threshold: 0.35 },
    );

    rows.forEach(function (row) {
      observer.observe(row);
    });
  }

  function start() {
    try {
      var flows = document.querySelectorAll("[data-flow]");
      if (flows.length === 0) {
        giveUp();
        return;
      }
      Array.prototype.forEach.call(flows, setup);
    } catch (error) {
      giveUp();
      throw error;
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
