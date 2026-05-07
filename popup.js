/**
 * Chronological Age Calculator – Chrome Extension
 * by ChronoAgeCalculator.com
 *
 * Accurate chronological age calculation using real calendar math.
 * Features: Reset, Copy to Clipboard, Local Storage, Dark Mode.
 * Keywords: age calculator, chronological age calculator, calculate age online
 */
(function () {
  "use strict";

  // ── DOM References ──────────────────────────────────────
  const dobInput = document.getElementById("dob-input");
  const refDateInput = document.getElementById("ref-date-input");
  const calculateBtn = document.getElementById("calculate-btn");
  const resetBtn = document.getElementById("reset-btn");
  const copyBtn = document.getElementById("copy-btn");
  const errorMsg = document.getElementById("error-msg");
  const resultsSection = document.getElementById("results-section");
  const themeToggle = document.getElementById("theme-toggle");

  const resultYears = document.getElementById("result-years");
  const resultMonths = document.getElementById("result-months");
  const resultDays = document.getElementById("result-days");
  const resultTotalMonths = document.getElementById("result-total-months");
  const resultTotalWeeks = document.getElementById("result-total-weeks");
  const resultTotalDays = document.getElementById("result-total-days");

  // Store the last calculated result for the Copy feature
  let lastResult = null;

  // ── Storage Helpers ─────────────────────────────────────

  /** Check if chrome.storage.local is available */
  function hasChromeStorage() {
    return typeof chrome !== "undefined" && chrome.storage && chrome.storage.local;
  }

  /** Save a key-value pair to storage */
  function store(key, value) {
    if (hasChromeStorage()) {
      chrome.storage.local.set({ [key]: value });
    } else {
      localStorage.setItem("chronoAge_" + key, value);
    }
  }

  /** Load a value from storage (async for chrome.storage) */
  function load(key, callback) {
    if (hasChromeStorage()) {
      chrome.storage.local.get([key], function (r) { callback(r[key] || null); });
    } else {
      callback(localStorage.getItem("chronoAge_" + key));
    }
  }

  // ── Initialization ──────────────────────────────────────

  function setDefaultRefDate() {
    refDateInput.value = formatDateForInput(new Date());
  }

  function loadSavedDob() {
    load("dob", function (val) { if (val) dobInput.value = val; });
  }

  function loadTheme() {
    load("theme", function (val) {
      applyTheme(val || getSystemTheme());
    });
  }

  function getSystemTheme() {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
  }

  function toggleTheme() {
    var current = document.documentElement.getAttribute("data-theme") || "light";
    var next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    store("theme", next);
  }

  // ── Date Helpers ────────────────────────────────────────

  /** Format Date as YYYY-MM-DD */
  function formatDateForInput(d) {
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }

  /** Parse YYYY-MM-DD into {year, month, day} or null */
  function parseDate(str) {
    if (!str) return null;
    var p = str.split("-");
    if (p.length !== 3) return null;
    var year = parseInt(p[0], 10);
    var month = parseInt(p[1], 10);
    var day = parseInt(p[2], 10);
    if (isNaN(year) || isNaN(month) || isNaN(day)) return null;
    if (month < 1 || month > 12 || day < 1 || day > 31) return null;
    return { year: year, month: month, day: day };
  }

  /** Days in a given month (1-indexed). Handles leap years. */
  function daysInMonth(month, year) {
    return new Date(year, month, 0).getDate();
  }

  // ── Core Age Calculation ────────────────────────────────

  /**
   * Calculate exact chronological age between two dates.
   * Uses real calendar logic — no 30-day approximation.
   *
   * Handles: leap years, month-length differences,
   * end-of-month edge cases, same-day birthdays.
   */
  function calculateAge(dob, ref) {
    var years = ref.year - dob.year;
    var months = ref.month - dob.month;
    var days = ref.day - dob.day;

    // Borrow from previous month if days are negative
    if (days < 0) {
      months--;
      var prevM = ref.month - 1 === 0 ? 12 : ref.month - 1;
      var prevY = ref.month - 1 === 0 ? ref.year - 1 : ref.year;
      days += daysInMonth(prevM, prevY);
    }

    // Borrow from year if months are negative
    if (months < 0) {
      years--;
      months += 12;
    }

    // Total days via Date diff (accurate across DST etc.)
    var d1 = new Date(dob.year, dob.month - 1, dob.day);
    var d2 = new Date(ref.year, ref.month - 1, ref.day);
    var totalDays = Math.floor((d2 - d1) / 86400000);
    var totalWeeks = Math.floor(totalDays / 7);
    var totalMonths = years * 12 + months;

    return {
      years: years, months: months, days: days,
      totalMonths: totalMonths, totalWeeks: totalWeeks, totalDays: totalDays
    };
  }

  // ── UI Helpers ──────────────────────────────────────────

  function showError(msg) {
    errorMsg.textContent = msg;
    errorMsg.classList.add("visible");
    resultsSection.classList.add("hidden");
  }

  function clearError() {
    errorMsg.textContent = "";
    errorMsg.classList.remove("visible");
  }

  /** Animate a value with pop effect */
  function animateValue(el, value, delay) {
    setTimeout(function () {
      el.textContent = value;
      el.classList.remove("pop");
      void el.offsetWidth; // reflow
      el.classList.add("pop");
    }, delay);
  }

  function fmt(n) { return n.toLocaleString(); }

  // ── Handlers ────────────────────────────────────────────

  /** Main calculate handler */
  function handleCalculate() {
    clearError();

    var dob = parseDate(dobInput.value);
    if (!dob) {
      showError("Please enter a valid Date of Birth.");
      dobInput.focus();
      return;
    }

    var ref = parseDate(refDateInput.value);
    if (!ref) {
      var today = new Date();
      ref = { year: today.getFullYear(), month: today.getMonth() + 1, day: today.getDate() };
      refDateInput.value = formatDateForInput(today);
    }

    // Validate calendar dates
    var dobDate = new Date(dob.year, dob.month - 1, dob.day);
    var refDate = new Date(ref.year, ref.month - 1, ref.day);

    if (dobDate.getMonth() !== dob.month - 1 || dobDate.getDate() !== dob.day) {
      showError("The Date of Birth is not a valid calendar date.");
      return;
    }
    if (refDate.getMonth() !== ref.month - 1 || refDate.getDate() !== ref.day) {
      showError("The Reference Date is not a valid calendar date.");
      return;
    }
    if (dobDate > refDate) {
      showError("Date of Birth cannot be after the Reference Date.");
      dobInput.focus();
      return;
    }

    // Save DOB
    store("dob", dobInput.value);

    // Calculate & display
    var r = calculateAge(dob, ref);
    lastResult = r;

    resultsSection.classList.remove("hidden");
    animateValue(resultYears, r.years, 0);
    animateValue(resultMonths, r.months, 80);
    animateValue(resultDays, r.days, 160);

    resultTotalMonths.textContent = fmt(r.totalMonths);
    resultTotalWeeks.textContent = fmt(r.totalWeeks);
    resultTotalDays.textContent = fmt(r.totalDays);
  }

  /** Reset all inputs, errors, and results */
  function handleReset() {
    dobInput.value = "";
    refDateInput.value = "";
    setDefaultRefDate();
    clearError();
    resultsSection.classList.add("hidden");
    lastResult = null;
    resetCopyBtn();
    dobInput.focus();
  }

  /** Copy result to clipboard */
  function handleCopy() {
    if (!lastResult) return;
    var r = lastResult;
    var text =
      "Age: " + r.years + " Years, " + r.months + " Months, " + r.days + " Days\n" +
      "Total Months: " + fmt(r.totalMonths) + "\n" +
      "Total Weeks: " + fmt(r.totalWeeks) + "\n" +
      "Total Days: " + fmt(r.totalDays) + "\n" +
      "— Calculated by ChronoAgeCalculator.com";

    navigator.clipboard.writeText(text).then(function () {
      copyBtn.classList.add("copied");
      var label = copyBtn.querySelector(".copy-text");
      if (label) label.textContent = "Copied!";
      setTimeout(resetCopyBtn, 2000);
    }).catch(function () {
      // Fallback
      var ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      copyBtn.classList.add("copied");
      var label = copyBtn.querySelector(".copy-text");
      if (label) label.textContent = "Copied!";
      setTimeout(resetCopyBtn, 2000);
    });
  }

  function resetCopyBtn() {
    copyBtn.classList.remove("copied");
    var label = copyBtn.querySelector(".copy-text");
    if (label) label.textContent = "Copy";
  }

  // ── Event Listeners ─────────────────────────────────────

  calculateBtn.addEventListener("click", handleCalculate);
  resetBtn.addEventListener("click", handleReset);
  copyBtn.addEventListener("click", handleCopy);

  // Enter key triggers calculation
  dobInput.addEventListener("keydown", function (e) { if (e.key === "Enter") handleCalculate(); });
  refDateInput.addEventListener("keydown", function (e) { if (e.key === "Enter") handleCalculate(); });

  themeToggle.addEventListener("click", toggleTheme);

  // External links: ensure they open in new tab in extension context
  document.querySelectorAll('a[target="_blank"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      if (typeof chrome !== "undefined" && chrome.tabs) {
        chrome.tabs.create({ url: this.href });
      } else {
        window.open(this.href, "_blank");
      }
    });
  });

  // ── Bootstrap ───────────────────────────────────────────
  setDefaultRefDate();
  loadSavedDob();
  loadTheme();
})();
