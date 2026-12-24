"use strict";

const SECOND = 1000;
const MINUTE = SECOND * 60;
const HOUR = MINUTE * 60;
const DAY = HOUR * 24;

let dateStart = "2022-08-12";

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
  let start = new Date(dateStart + "T00:00:00");
  let end = new Date(Date.now());

  let days = countDays(start, end);
  let weeks = countWeeks(start, end);
  let months = countMonths(start, end);
  let years = countYears(months);
  let relativeMonths = countRelativeMonths(years, months);
  let relativeDays = countRelativeDays(start, end);

  return { days, weeks, months, years, relativeMonths, relativeDays };
}

const stats = getStatistics();
console.log(stats);
