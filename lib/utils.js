function formatCurrentDate(date) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(date);
}


export function CurrentDate() {
  return formatCurrentDate(new Date());
}
