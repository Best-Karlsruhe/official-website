// 24-hour time entry. <input type="datetime-local"> follows the browser's language (AM/PM for en-US),
// so the admin form takes the date and the time separately.

/** "930", "9:30", "9.30" -> "09:30", "18" -> "18:00"; null if not a time between 00:00 and 23:59. */
export function parseTime(input: string): string | null {
    const s = input.trim();
    const m = /^(\d{1,2})[:.](\d{2})$/.exec(s) ?? /^(\d{1,2}?)(\d{2})$/.exec(s) ?? /^(\d{1,2})()$/.exec(s);
    if (!m) return null;
    const h = Number(m[1]), min = Number(m[2]);
    if (h > 23 || min > 59) return null;
    return `${String(h).padStart(2, "0")}:${String(min).padStart(2, "0")}`;
}

/** The stored shape "YYYY-MM-DDTHH:MM" (local time, no zone), or "" if either part is missing or invalid. */
export function combineDateTime(day: string, time: string): string {
    const t = parseTime(time);
    return /^\d{4}-\d{2}-\d{2}$/.test(day) && t ? `${day}T${t}` : "";
}
