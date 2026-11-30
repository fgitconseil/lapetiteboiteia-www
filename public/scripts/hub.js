// @ts-check
// "Comment ça se passe": the diagram (`[data-flow]`). Same engine as the
// earlier central hub of main, fitted to the v2.2 rows.
//
// One entry at a time, in a loop: the team's sentence lights up; a pulse
// travels from it into the La Petite Boîte IA box; the entry's label in the
// box lights up; the pulse goes on to the answer, which stays lit; then the
// next entry. The entry marked [data-flow-decide] then plays the « Décider »
// beat: its label gives way to the « Décider » button, then to the decided
// label, and a second pulse carries the decision to its answer, whose badge
// changes. Then a pause, and it starts again.
//
// The states of that entry are elements with [data-when]: "pending",
// "deciding", "decided" (space separated when shared). The markup ships the
// decided state; the script toggles `hidden`.
//
// One requestAnimationFrame loop drives the steps. It runs only while the
// diagram is on screen: off screen it pauses where it is and resumes on
// return. Link paths are recomputed from the real positions on every resize.
//
// Loaded WITHOUT `defer`, in <head>, on purpose: the links and the active
// state only exist under `html[data-flux]`, set here before first paint.
// Without JavaScript, without IntersectionObserver, or under
// `prefers-reduced-motion`, the attribute is never set: every entry stays
// visible, static, with the decided entry decided.
//
// No copy here: every visible text lives in the page. No SVG element is
// created: the script only sets the `d` of paths already in the markup and
// moves the dots.
(function () {
  "use strict";

  /** Step durations, in milliseconds. */
  var DURATIONS = {
    lightUp: 600,
    travel: 1200,
    pause: 800,
    hold: 2200,
    decide: 1400,
    fadeOut: 500,
    loopPause: 2500,
  };
  // A clock jump (background tab) must not skip steps.
  var MAX_STEP_MS = 64;

  var root = document.documentElement;
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /**
   * @typedef {{ element: Element, play: () => void, pause: () => void, stop: () => void }} Flow
   * @typedef {{ duration: number, start: () => void, paths?: SVGPathElement[] }} Step
   * @typedef {{ left: number, right: number, top: number, bottom: number, midX: number, midY: number }} Box
   */

  /** @type {Flow[]} */
  var flows = [];

  /** @param {number} x */
  function ease(x) {
    return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
  }

  /** @param {number} n */
  function round(n) {
    return Math.round(n * 10) / 10;
  }

  /**
   * @template T
   * @param {T | null | undefined} value
   * @param {string} what
   * @returns {T}
   */
  function must(value, what) {
    if (value === null || value === undefined) {
      throw new Error("flow: missing " + what);
    }
    return value;
  }

  /**
   * @param {Element} flow
   * @returns {Flow | null}
   */
  function createFlow(flow) {
    var links = flow.querySelector(".flow-links");
    if (!(links instanceof SVGSVGElement)) {
      return null;
    }
    var svg = links;
    var sideBySide = window.matchMedia("(min-width: 1024px)");

    /** @type {SVGCircleElement[]} */
    var dots = [];
    var circles = links.querySelectorAll(".flow-dot");
    for (var c = 0; c < circles.length; c++) {
      var circle = circles[c];
      if (circle instanceof SVGCircleElement) {
        dots.push(circle);
      }
    }

    /**
     * @param {string} selector
     * @returns {SVGPathElement}
     */
    function path(selector) {
      var found = svg.querySelector(selector);
      if (!(found instanceof SVGPathElement)) {
        throw new Error("flow: no path " + selector);
      }
      return found;
    }

    /**
     * @typedef {{ row: Element, decide: boolean, say: Element, term: Element, answers: Element[], lineIn: SVGPathElement, linesOut: SVGPathElement[] }} Entry
     * @type {Entry[]}
     */
    var entries = [];
    var rows = flow.querySelectorAll("[data-flow-row]");
    for (var r = 0; r < rows.length; r++) {
      var row = must(rows[r], "row");
      var answers = Array.prototype.slice.call(row.querySelectorAll("[data-flow-answer]"));
      /** @type {SVGPathElement[]} */
      var linesOut = [];
      for (var a = 0; a < answers.length; a++) {
        linesOut.push(path('.flow-line[data-row="' + r + '"][data-leg="out"][data-answer="' + a + '"]'));
      }
      entries.push({
        row: row,
        decide: row.hasAttribute("data-flow-decide"),
        say: must(row.querySelector("[data-flow-say]"), "sentence"),
        term: must(row.querySelector("[data-flow-term]"), "label"),
        answers: answers,
        lineIn: path('.flow-line[data-row="' + r + '"][data-leg="in"]'),
        linesOut: linesOut,
      });
    }
    if (entries.length === 0 || dots.length === 0) {
      return null;
    }

    /**
     * @param {Element} element
     * @returns {Box}
     */
    function box(element) {
      var base = flow.getBoundingClientRect();
      var rect = element.getBoundingClientRect();
      return {
        left: rect.left - base.left,
        right: rect.right - base.left,
        top: rect.top - base.top,
        bottom: rect.bottom - base.top,
        midX: rect.left - base.left + rect.width / 2,
        midY: rect.top - base.top + rect.height / 2,
      };
    }

    /**
     * A curve from (x1, y1) to (x2, y2), horizontal at both ends.
     * @param {number} x1
     * @param {number} y1
     * @param {number} x2
     * @param {number} y2
     */
    function curve(x1, y1, x2, y2) {
      var e = (x2 - x1) / 2;
      return "M" + round(x1) + " " + round(y1) +
        " C" + round(x1 + e) + " " + round(y1) +
        " " + round(x2 - e) + " " + round(y2) +
        " " + round(x2) + " " + round(y2);
    }

    function draw() {
      var side = sideBySide.matches;
      for (var n = 0; n < entries.length; n++) {
        drawEntry(must(entries[n], "entry"), side);
      }
    }

    /**
     * @param {Entry} entry
     * @param {boolean} side three columns (from 1024px) rather than stacked
     */
    function drawEntry(entry, side) {
      var say = box(entry.say);
      var term = box(entry.term);
      if (side) {
        // Side by side: from the sentence into the box, up to the label;
        // then from the label out of the box to each answer.
        entry.lineIn.setAttribute("d", curve(say.right, say.midY, term.left, term.midY));
        entry.linesOut.forEach(function (line, i) {
          var answer = box(must(entry.answers[i], "answer"));
          line.setAttribute("d", curve(term.right, term.midY, answer.left, answer.midY));
        });
      } else {
        // Stacked: straight down, sentence to label, label to answer.
        entry.lineIn.setAttribute("d", "M" + round(term.midX) + " " + round(say.bottom) + " V" + round(term.top));
        entry.linesOut.forEach(function (line, i) {
          var answer = box(must(entry.answers[i], "answer"));
          line.setAttribute("d", "M" + round(term.midX) + " " + round(term.bottom) + " V" + round(answer.top));
        });
      }
    }

    function hideDots() {
      dots.forEach(function (dot) {
        dot.style.opacity = "0";
      });
    }

    function dimAll() {
      var active = flow.querySelectorAll("[data-active]");
      for (var k = 0; k < active.length; k++) {
        var element = active[k];
        if (element) {
          element.removeAttribute("data-active");
        }
      }
      hideDots();
    }

    /**
     * Shows the [data-when] elements of a decided entry that match the state.
     * @param {"pending" | "deciding" | "decided"} state
     */
    function setState(state) {
      entries.forEach(function (entry) {
        if (!entry.decide) {
          return;
        }
        var elements = entry.row.querySelectorAll("[data-when]");
        for (var k = 0; k < elements.length; k++) {
          var element = elements[k];
          if (element instanceof HTMLElement) {
            element.hidden = (element.getAttribute("data-when") || "").split(" ").indexOf(state) === -1;
          }
        }
      });
      // A label or a badge may change height: the links follow.
      draw();
    }

    /** @param {Element} element */
    function light(element) {
      element.setAttribute("data-active", "");
    }

    // Six steps per entry, three more for the « Décider » beat, then a pause
    // before the loop starts again.
    /** @type {Step[]} */
    var steps = [];
    entries.forEach(function (entry, n) {
      steps.push({
        duration: DURATIONS.lightUp,
        start: function () {
          dimAll();
          if (n === 0) {
            setState("pending");
          }
          light(entry.say);
        },
      });
      steps.push({ duration: DURATIONS.travel, paths: [entry.lineIn], start: function () { light(entry.lineIn); } });
      steps.push({ duration: DURATIONS.pause, start: function () { hideDots(); light(entry.term); } });
      steps.push({
        duration: DURATIONS.travel,
        paths: entry.linesOut,
        start: function () { entry.linesOut.forEach(light); },
      });
      steps.push({ duration: DURATIONS.hold, start: function () { hideDots(); entry.answers.forEach(light); } });
      if (entry.decide) {
        steps.push({ duration: DURATIONS.decide, start: function () { setState("deciding"); } });
        steps.push({
          duration: DURATIONS.travel,
          paths: entry.linesOut,
          start: function () { setState("decided"); },
        });
        steps.push({ duration: DURATIONS.hold, start: hideDots });
      }
      steps.push({ duration: DURATIONS.fadeOut, start: dimAll });
    });
    steps.push({ duration: DURATIONS.loopPause, start: dimAll });

    var index = 0;
    var elapsed = 0;
    var started = false;
    var running = false;
    /** @type {number | null} */
    var previous = null;
    /** @type {number | null} */
    var frame = null;

    /**
     * @param {SVGPathElement[]} paths
     * @param {number} progress
     */
    function placeDots(paths, progress) {
      dots.forEach(function (dot, i) {
        var line = paths[i];
        if (!line) {
          dot.style.opacity = "0";
          return;
        }
        var point = line.getPointAtLength(line.getTotalLength() * ease(progress));
        dot.setAttribute("cx", String(round(point.x)));
        dot.setAttribute("cy", String(round(point.y)));
        dot.style.opacity = "1";
      });
    }

    /** @param {number} timestamp */
    function tick(timestamp) {
      if (!running) {
        return;
      }
      if (previous !== null) {
        elapsed += Math.min(timestamp - previous, MAX_STEP_MS);
      }
      previous = timestamp;

      var current = must(steps[index], "step");
      while (elapsed >= current.duration) {
        elapsed -= current.duration;
        index = (index + 1) % steps.length;
        current = must(steps[index], "step");
        current.start();
      }
      if (current.paths) {
        placeDots(current.paths, elapsed / current.duration);
      }
      frame = window.requestAnimationFrame(tick);
    }

    /** @type {ResizeObserver | null} */
    var resizeObserver = null;
    if ("ResizeObserver" in window) {
      resizeObserver = new ResizeObserver(draw);
      resizeObserver.observe(flow);
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(draw);
    }
    draw();

    function pause() {
      running = false;
      if (frame !== null) {
        window.cancelAnimationFrame(frame);
        frame = null;
      }
    }

    return {
      element: flow,
      play: function () {
        if (running) {
          return;
        }
        if (!started) {
          started = true;
          must(steps[0], "step").start();
        }
        running = true;
        previous = null;
        frame = window.requestAnimationFrame(tick);
      },
      pause: pause,
      stop: function () {
        pause();
        if (resizeObserver !== null) {
          resizeObserver.disconnect();
        }
        dimAll();
        setState("decided");
      },
    };
  }

  /** @type {IntersectionObserver | null} */
  var observer = null;

  function start() {
    // `[data-flow]`, NOT `[data-flux]`: that one is on <html> to enable the
    // animation, and selecting it would drive the whole page.
    var elements = document.querySelectorAll("[data-flow]");
    flows = [];
    try {
      for (var i = 0; i < elements.length; i++) {
        var element = elements[i];
        var created = element ? createFlow(element) : null;
        if (created) {
          flows.push(created);
        }
      }
    } catch (error) {
      // Never leave the page half animated: back to the static diagram.
      stopAll();
      root.removeAttribute("data-flux");
      throw error;
    }
    if (flows.length === 0) {
      root.removeAttribute("data-flux");
      return;
    }
    observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          flows.forEach(function (item) {
            if (item.element === entry.target) {
              if (entry.isIntersecting) {
                item.play();
              } else {
                item.pause();
              }
            }
          });
        });
      },
      { threshold: 0.2 }
    );
    flows.forEach(function (item) {
      if (observer) {
        observer.observe(item.element);
      }
    });
  }

  function stopAll() {
    if (observer !== null) {
      observer.disconnect();
      observer = null;
    }
    flows.forEach(function (item) {
      item.stop();
    });
    flows = [];
  }

  function apply() {
    if (reducedMotion.matches || !("IntersectionObserver" in window)) {
      root.removeAttribute("data-flux");
      stopAll();
      return;
    }
    root.setAttribute("data-flux", "");
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", start, { once: true });
    } else if (observer === null) {
      start();
    }
  }

  apply();
  // The preference can change with the page open: the diagram follows, no reload.
  if (reducedMotion.addEventListener) {
    reducedMotion.addEventListener("change", apply);
  }
})();
