function addSixMonths(date) {
    const day = date.getDate();
    date.setMonth(date.getMonth() + 6, 1);
    date.setDate(
        Math.min(day, new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate())
    );
    return date;
}

function formatDate(date) {
    return new Intl.DateTimeFormat(undefined, {
        year: "numeric",
        month: "long",
        day: "numeric"
    }).format(date);
}

function updateUpcomingDate(service, serviceDateValue) {
    const upcomingDate = addSixMonths(
        new Date(`${serviceDateValue}T00:00:00`)
    );
    const dateTime = [
        upcomingDate.getFullYear(),
        String(upcomingDate.getMonth() + 1).padStart(2, "0"),
        String(upcomingDate.getDate()).padStart(2, "0")
    ].join("-");

    const dateElement = document.getElementById(`${service}-upcoming-date`);
    const formattedDate = formatDate(upcomingDate);
    dateElement.dateTime = dateTime;
    dateElement.textContent = formattedDate;
    document.getElementById(`${service}-status`).textContent = "Upcoming";
    return formattedDate;
}

document.getElementById("vehicle-registration-form").addEventListener("submit", (event) => {
    event.preventDefault();

    const serviceDate = document.getElementById("Dateofservice").value;
    updateUpcomingDate("oil-change", serviceDate);
    updateUpcomingDate("tire-rotation", serviceDate);

    document.getElementById("schedule-message").textContent =
        "Upcoming service dates have been calculated.";
});

document.querySelectorAll("[data-service]").forEach((button) => {
    button.addEventListener("click", () => {
        const service = button.dataset.service;
        const completedDate = document.getElementById(`${service}-date`);

        if (!completedDate.reportValidity()) {
            return;
        }

        const nextDate = updateUpcomingDate(service, completedDate.value);
        document.getElementById("schedule-message").textContent =
            `${button.closest("tr").cells[0].textContent} completed. Next service is due ${nextDate}.`;
    });
});