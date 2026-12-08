const KEY = 'evokenxt:demo-bookings';

export const loadBookings = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]');
  } catch {
    return [];
  }
};

export const saveBooking = (booking) => {
  const entry = { ...booking, id: Date.now().toString(36), createdAt: new Date().toISOString() };
  try {
    localStorage.setItem(KEY, JSON.stringify([...loadBookings(), entry]));
  } catch {
    /* storage may be full or disabled; the success screen still shows */
  }
  return entry;
};
