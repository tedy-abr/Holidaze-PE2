export function getExcludedIntervals(bookings = []) {
  return bookings.map((booking) => ({
    start: new Date(booking.dateFrom),
    end: new Date(booking.dateTo),
  }));
}

//Validates if a selected date range collides with any existing bookings
export function checkDateOverlap(start, end, bookings = []) {
  return bookings.some((booking) => {
    const bStart = new Date(booking.dateFrom);
    const bEnd = new Date(booking.dateTo);
    return start < bEnd && end > bStart;
  });
}

export function calculateNights(start, end) {
  if (!start || !end) return 0;
  const timeDiff = end.getTime() - start.getTime();
  return Math.max(0, Math.ceil(timeDiff / (1000 * 3600 * 24)));
}
