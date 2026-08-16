// =====================================================
// ETHIOPIAN CALENDAR
// =====================================================

export const ETHIOPIAN_MONTHS = [
  {
    number: 1,
    name: "Meskerem",
    days: 30,
  },
  {
    number: 2,
    name: "Tikimt",
    days: 30,
  },
  {
    number: 3,
    name: "Hidar",
    days: 30,
  },
  {
    number: 4,
    name: "Tahsas",
    days: 30,
  },
  {
    number: 5,
    name: "Tir",
    days: 30,
  },
  {
    number: 6,
    name: "Yekatit",
    days: 30,
  },
  {
    number: 7,
    name: "Megabit",
    days: 30,
  },
  {
    number: 8,
    name: "Miazia",
    days: 30,
  },
  {
    number: 9,
    name: "Ginbot",
    days: 30,
  },
  {
    number: 10,
    name: "Sene",
    days: 30,
  },
  {
    number: 11,
    name: "Hamle",
    days: 30,
  },
  {
    number: 12,
    name: "Nehase",
    days: 30,
  },
  {
    number: 13,
    name: "Pagumen",
    days: 5,
  },
];


// =====================================================
// ETHIOPIAN LEAP YEAR
// =====================================================

export function isEthiopianLeapYear(year) {
  return year % 4 === 3;
}


// =====================================================
// GET ETHIOPIAN MONTHS
// =====================================================

export function getEthiopianMonths(year) {
  return ETHIOPIAN_MONTHS.map((month) => {
    if (month.number === 13) {
      return {
        ...month,
        days: isEthiopianLeapYear(year) ? 6 : 5,
      };
    }

    return {
      ...month,
    };
  });
}


// =====================================================
// CREATE DATE KEY
// =====================================================

export function createEthiopianDateKey(
  year,
  month,
  day
) {
  return [
    year,
    String(month).padStart(2, "0"),
    String(day).padStart(2, "0"),
  ].join("-");
}


// =====================================================
// GET MONTH NAME
// =====================================================

export function getEthiopianMonthName(month) {
  const found = ETHIOPIAN_MONTHS.find(
    (item) => item.number === Number(month)
  );

  return found ? found.name : "";
}


// =====================================================
// GET DAY OF YEAR
// =====================================================

export function getEthiopianDayOfYear(
  year,
  month,
  day
) {
  const months = getEthiopianMonths(year);

  let dayOfYear = 0;

  for (const currentMonth of months) {
    if (currentMonth.number >= month) {
      break;
    }

    dayOfYear += currentMonth.days;
  }

  dayOfYear += day;

  return dayOfYear;
}


// =====================================================
// GREGORIAN → ETHIOPIAN
// =====================================================

export function getTodayEthiopianDate() {
  const now = new Date();

  const gregorianYear = now.getFullYear();
  const gregorianMonth = now.getMonth() + 1;
  const gregorianDay = now.getDate();

  // ---------------------------------------------------
  // Ethiopian year
  // ---------------------------------------------------

  let ethYear = gregorianYear - 8;

  if (
    gregorianMonth > 9 ||
    (
      gregorianMonth === 9 &&
      gregorianDay >= 11
    )
  ) {
    ethYear = gregorianYear - 7;
  }

  // ---------------------------------------------------
  // Ethiopian New Year
  // ---------------------------------------------------

  const newYearGregorian = new Date(
    ethYear + 7,
    8,
    11
  );

  const currentGregorian = new Date(
    gregorianYear,
    gregorianMonth - 1,
    gregorianDay
  );

  // ---------------------------------------------------
  // Difference
  // ---------------------------------------------------

  const difference =
    Math.floor(
      (
        currentGregorian.getTime() -
        newYearGregorian.getTime()
      ) /
      (1000 * 60 * 60 * 24)
    );

  // ---------------------------------------------------
  // Month
  // ---------------------------------------------------

  let ethMonth;
  let ethDay;

  if (difference >= 0) {
    ethMonth =
      Math.floor(difference / 30) + 1;

    ethDay =
      (difference % 30) + 1;
  } else {
    /*
     * Safety fallback.
     * This handles dates immediately before
     * Ethiopian New Year.
     */

    ethMonth = 13;
    ethDay = 5;
  }

  // ---------------------------------------------------
  // Safety
  // ---------------------------------------------------

  if (ethMonth > 13) {
    ethMonth = 13;
  }

  const months =
    getEthiopianMonths(ethYear);

  const currentMonth =
    months.find(
      (month) =>
        month.number === ethMonth
    );

  if (
    currentMonth &&
    ethDay > currentMonth.days
  ) {
    ethDay = currentMonth.days;
  }

  // ---------------------------------------------------
  // Month name
  // ---------------------------------------------------

  const monthName =
    getEthiopianMonthName(
      ethMonth
    );

  // ---------------------------------------------------
  // Day of year
  // ---------------------------------------------------

  const dayOfYear =
    getEthiopianDayOfYear(
      ethYear,
      ethMonth,
      ethDay
    );

  // ---------------------------------------------------
  // Return
  // ---------------------------------------------------

  return {
    year: ethYear,

    month: ethMonth,

    day: ethDay,

    monthName,

    dayName:
      now.toLocaleDateString(
        "en-US",
        {
          weekday: "long",
        }
      ),

    dayOfYear,

    dateKey:
      createEthiopianDateKey(
        ethYear,
        ethMonth,
        ethDay
      ),
  };
}