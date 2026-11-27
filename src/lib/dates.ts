const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHS_LONG = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/** "2023-07-11" → "11 Jul 2023", "2021-05" → "May 2021", "2016" → "2016". Locale-independent. */
export function formatDate(iso: string, long = false): string {
  const [y, m, d] = iso.split("-");
  const names = long ? MONTHS_LONG : MONTHS;
  if (d) return `${Number(d)} ${names[Number(m) - 1]} ${y}`;
  if (m) return `${names[Number(m) - 1]} ${y}`;
  return y;
}

export const yearOf = (iso: string) => iso.slice(0, 4);
