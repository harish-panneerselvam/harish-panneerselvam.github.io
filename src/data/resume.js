// The one source of truth is resume.json (JSON Resume v1, plus "x-" fields the site needs).
// Edit that file; every section, Fig. 1, and the case studies read from it.
import resume from "./resume.json";

export default resume;

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2023-06" → "Jun 2023"; missing → "Present". */
export const monthYear = (date) => {
    if (!date) return "Present";
    const [y, m] = date.split("-");
    return m ? `${MONTHS[Number(m) - 1]} ${y}` : y;
};

/** "2023-06" → 2023.42 (fraction of the year), for plotting. Missing → today. */
export const decimalYear = (date) => {
    if (!date) {
        const now = new Date();
        return now.getFullYear() + now.getMonth() / 12;
    }
    const [y, m = "1"] = date.split("-");
    return Number(y) + (Number(m) - 1) / 12;
};

export const range = (start, end) => `${monthYear(start)} – ${monthYear(end)}`;
