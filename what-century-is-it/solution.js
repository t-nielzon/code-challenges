function centuryFromYear(year) {
  const century = Math.ceil(Number(year) / 100);
  const lastDigit = century % 10;
  const lastTwoDigits = century % 100;
  
  let suffix;
  if ((lastTwoDigits === 11) || (lastTwoDigits === 12) || (lastTwoDigits === 13)) {
    suffix = "th";
  } else if (lastDigit === 1) {
    suffix = "st";
  } else if (lastDigit === 2) {
    suffix = "nd";
  } else if (lastDigit === 3) {
    suffix = "rd";
  } else {
    suffix = "th";
  }
  
  return century + suffix;
}