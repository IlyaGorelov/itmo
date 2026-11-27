export function initResultsTable() {
    document.querySelectorAll(".resultTime").forEach((timeElement) => {
        const timestamp = timeElement.dateTime;

        if (timestamp) {
            timeElement.textContent = new Intl.DateTimeFormat("ru-RU", {
                dateStyle: "medium",
                timeStyle: "short",
            }).format(new Date(timestamp));
        }
    });
}