"use strict";

const SECOND = 1000;
const MINUTE = SECOND * 60;
const HOUR = MINUTE * 60;
const DAY = HOUR * 24;

let anniversary = "2022-08-12";

function countDays(start, end) {
  const utcStart = Date.UTC(start.getFullYear(), start.getMonth(), start.getDate());
  const utcEnd = Date.UTC(end.getFullYear(), end.getMonth(), end.getDate());
  return Math.floor((utcEnd - utcStart) / DAY);
}

function countWeeks(start, end) {
  let daysCount = countDays(start, end);
  let weeksCount = Math.floor(daysCount / 7);
  return weeksCount;
}

function countMonths(start, end) {
  let monthsCount =
    end.getFullYear() - start.getFullYear() >= 1
      ? 12 - start.getMonth() + 12 * (end.getFullYear() - start.getFullYear() - 1) + end.getMonth()
      : end.getMonth() - start.getMonth();
  monthsCount -= end.getDate() >= start.getDate() ? 0 : 1;
  return monthsCount;
}

function countYears(monthsCount) {
  return Math.floor(monthsCount / 12);
}

function countRelativeMonths(yearsCount, monthsCount) {
  return monthsCount - 12 * yearsCount;
}

function countRelativeDays(start, end) {
  let relativeStart = new Date(
    end.getDate() < start.getDate() && end.getMonth() === 0
      ? end.getFullYear() - 1
      : end.getFullYear(),
    end.getDate() < start.getDate()
      ? end.getMonth() === 0
        ? 11
        : end.getMonth() - 1
      : end.getMonth(),
    start.getDate(),
  );
  let relativeDaysCount = countDays(relativeStart, end);
  return relativeDaysCount;
}

function getStatistics() {
  let start = new Date(anniversary + "T00:00:00");
  let end = new Date(Date.now());

  let days = countDays(start, end);
  let weeks = countWeeks(start, end);
  let months = countMonths(start, end);
  let years = countYears(months);
  let relativeMonths = countRelativeMonths(years, months);
  let relativeDays = countRelativeDays(start, end);

  return { days, weeks, months, years, relativeMonths, relativeDays };
}

function showStatistics(stats) {
  document.getElementById("days").textContent = stats.days.toLocaleString("de-DE");
  document.getElementById("weeks").textContent = stats.weeks.toLocaleString("de-DE");
  document.getElementById("months").textContent = stats.months.toLocaleString("de-DE");
  document.getElementById("time").textContent =
    `${stats.years} Jahre, ${stats.relativeMonths} Monate und ${stats.relativeDays} Tage`;
  let anniversaryDate = new Date(anniversary);
  document.getElementById("anniversary").textContent = anniversaryDate.toLocaleDateString("de-DE", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

const stats = getStatistics();
showStatistics(stats);

// --- Images --- //
document.getElementById("hero").addEventListener("click", (event) => {
  if (event.target.closest("#settings-btn")) return;
  changeImage();
});
const images = 3;

for (let i = 1; i <= images; i++) {
  const img = new Image();
  img.src = `images/image${i}.jpeg`;
}

let counter = 1;
function changeImage() {
  counter = counter === images ? 1 : counter + 1;
  document.getElementById("hero").style.backgroundImage =
    `linear-gradient(rgba(4, 9, 30, 0.4), rgba(4, 9, 30, 0.4)), url(images/image${counter}.jpeg)`;
}
