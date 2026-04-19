//The code should produce the calendar for the current month.
//Add <tr> and <td> elements to the HTML file to implement the calendar cells.
//Assign the <td> element for today’s date to the “today” CSS class so it displays with a different background color.

"use strict";
const getElement = selector => document.querySelector(selector);

document.addEventListener("DOMContentLoaded", () => {

    const calendarBody = getElement("#calendar-body");

    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();

    // First day of month
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();

    // Total days in month
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

    let row = document.createElement("tr");

    // Fill empty cells before first day
    for (let i = 0; i < firstDay; i++) {
        row.appendChild(document.createElement("td"));
    }

    for (let day = 1; day <= daysInMonth; day++) {
        const cell = document.createElement("td");
        cell.textContent = day;

        // Highlight today
        if (
            day === today.getDate() &&
            currentMonth === today.getMonth() &&
            currentYear === today.getFullYear()
        ) {
            cell.classList.add("today");
        }

        row.appendChild(cell);

        // Start new row every Saturday
        if ((firstDay + day) % 7 === 0) {
            calendarBody.appendChild(row);
            row = document.createElement("tr");
        }
    }

    // Append last row
    if (row.children.length > 0) {
        calendarBody.appendChild(row);
    }
});