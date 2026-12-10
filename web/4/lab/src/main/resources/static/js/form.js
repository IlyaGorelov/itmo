import { redrawGraphWithResults } from "./graph.js";
import { initResultsTable } from "./results.js";

export function initForm(form) {
    const xInputs = form.querySelectorAll('input[name="x"]');

    xInputs.forEach((input) => {
        input.addEventListener("change", () => {
            if (input.checked) {
                xInputs.forEach((other) => {
                    if (other !== input) {
                        other.checked = false;
                    }
                });
            }
        });
    });

    const rValues = ["1", "2", "3", "4", "5"];

    const rInput = form.querySelector("#r");
    const previousR = document.getElementById("rPrevious");
    const currentR = document.getElementById("rCurrent");
    const nextR = document.getElementById("rNext");
    const nextRButton = document.getElementById("nextR");

    let rIndex = rValues.indexOf(rInput.value);

    if (rIndex === -1) {
        rIndex = 0;
    }

    function updateR() {
        previousR.textContent =
            rValues[(rIndex - 1 + rValues.length) % rValues.length];

        currentR.textContent = rValues[rIndex];

        nextR.textContent =
            rValues[(rIndex + 1) % rValues.length];

        rInput.value = rValues[rIndex];
    }

    nextRButton.addEventListener("click", () => {
        rIndex = (rIndex + 1) % rValues.length;
        updateR();
    });

    updateR();

    form.addEventListener("submit", async (event) => {
        event.preventDefault();
        removeErrors();

        let wasError = false;

        const formData = new FormData(form);

        const xString = formData.get("x");
        const yString = formData.get("y");

        if (xString === null) {
            showErrorX("Выберите X");
            wasError = true;
        }

        if (yString === null || yString.trim() === "") {
            showErrorY("Введите Y");
            wasError = true;
        }

        const y = Number(yString);

        if (
            yString !== null &&
            yString.trim() !== "" &&
            (!Number.isFinite(y) || y < -3 || y > 5)
        ) {
            showErrorY("Y должен быть числом от -3 до 5");
            wasError = true;
        }

        if (wasError) {
            return
        }

        try {
            const response = await fetch(form.action, {
                method: "POST",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded"
                },
                body: new URLSearchParams(formData)
            });

            if (!response.ok) {
                alert("Ошибка при отправке данных");
                return;
            }

            const result = await response.json();

            addResultRow(result);
            redrawGraphWithResults();

        } catch (error) {
            console.error(error);
            alert("Не удалось отправить данные");
        }
    });
}

function showErrorX(errorText) {
    const existingError = document.getElementById("errorX");

    if (existingError && existingError.textContent === "") {
        existingError.textContent = errorText;
    }
}

function showErrorY(errorText) {
    const existingError = document.getElementById("errorY");

    if (existingError && existingError.textContent === "") {
        existingError.textContent = errorText;
    }
}


function removeErrors() {
    document.getElementById("errorX").textContent = "";
    document.getElementById("errorY").textContent = "";
}

function addResultRow(result) {
    const tbody = document.getElementById("resultBody");
    const row = document.createElement("tr");

    row.dataset.x = result.x;
    row.dataset.y = result.y;
    row.dataset.r = result.r;
    row.dataset.hit = result.checkingResult;

    const values = [
        tbody.rows.length + 1,
        result.x,
        result.y,
        result.r,
        result.checkingResult ? "Да" : "Нет"
    ];

    values.forEach((value) => {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
    });

    const timeCell = document.createElement("td");
    const timeEl = document.createElement("time");
    timeEl.className = "resultTime";
    timeEl.dateTime = result.currentTime;
    timeEl.textContent = formatTimestamp(result.currentTime);
    timeCell.appendChild(timeEl);
    row.appendChild(timeCell);

    const execCell = document.createElement("td");
    execCell.textContent = result.executionTimeMs;
    row.appendChild(execCell);

    tbody.appendChild(row);
}

function formatTimestamp(raw) {
    const date = new Date(raw);
    if (isNaN(date)) return raw;
    return new Intl.DateTimeFormat("ru-RU", {
        dateStyle: "medium",
        timeStyle: "short",
    }).format(date);
}