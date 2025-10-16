function normalizeToMidnight(date) {
    if (!(date instanceof Date)) return new Date(0);
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}
function parseDDMMYYYY(dateString) {
    if (!dateString) return 0;
    const [dd, mm, yyyy] = dateString?.split("-");
    return new Date(`${yyyy}-${mm}-${dd}`);
}
export function isWithinLast15Days(dateString) {
    const inputDate = normalizeToMidnight(parseDDMMYYYY(dateString));
    if (isNaN(inputDate)) return false;
    const today = normalizeToMidnight(new Date());
    const fifteenDaysAgo = new Date(today);
    fifteenDaysAgo.setDate(today.getDate() - 15);
    return inputDate >= fifteenDaysAgo && inputDate <= today;
}
export function isWithinLast30Days(dateString) {
    const inputDate = normalizeToMidnight(parseDDMMYYYY(dateString));
    if (isNaN(inputDate)) return false;
    const today = normalizeToMidnight(new Date());
    const thirtyDaysAgo = new Date(today);
    thirtyDaysAgo.setDate(today.getDate() - 30);
    return inputDate >= thirtyDaysAgo && inputDate <= today;
}
