export const money = n =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n || 0);

// Local-date helpers (toISOString() is UTC and gives the wrong day/month for users in India late at night / early morning)
export const todayLocal = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
export const currentMonthLocal = () => todayLocal().slice(0, 7);

// Transactions are stored as UTC midnight, so always display them in UTC to avoid off-by-one days
export const formatDate = value =>
  new Date(value).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' });
