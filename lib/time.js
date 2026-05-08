export function parseRelativeTime(relativeText) {
  if (!relativeText) {
    return new Date();
  }

  const match = relativeText.match(/(\d+)\s+(minute|minutes|hour|hours|day|days|month|months|year|years)/i);

  if (!match) {
    return new Date();
  }

  const amount = Number(match[1]);
  const unit = match[2].toLowerCase();
  const now = new Date();

  if (unit.startsWith("minute")) {
    now.setMinutes(now.getMinutes() - amount);
  } else if (unit.startsWith("hour")) {
    now.setHours(now.getHours() - amount);
  } else if (unit.startsWith("day")) {
    now.setDate(now.getDate() - amount);
  } else if (unit.startsWith("month")) {
    now.setMonth(now.getMonth() - amount);
  } else if (unit.startsWith("year")) {
    now.setFullYear(now.getFullYear() - amount);
  }

  return now;
}
