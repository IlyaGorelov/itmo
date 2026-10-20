export function initForm(form) {
    form.addEventListener("submit", (event) => {
        removeErrors();

        let wasError = false;

        const formData = new FormData(event.target);

        const xString = formData.get("x");
        const yString = formData.get("y");
        const rString = formData.get("r");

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
            (!Number.isFinite(y) || y < -5 || y > 5)
        ) {
            showErrorY("Y должен быть числом от -5 до 5");
            wasError = true;
        }

        const validR = ["1", "1.5", "2", "2.5", "3"];
        if (!validR.includes(rString)) {
            showErrorR("Выберите допустимый R");
            wasError = true;
        }

        if (wasError) {
            event.preventDefault();
        }
    });
}

function showErrorX(errorText) {
    const existingError = document.getElementById("errorX");

    if (existingError && existingError.textContent == "") {
        existingError.textContent = errorText;
        return;
    }
}

function showErrorY(errorText) {
    const existingError = document.getElementById("errorY");

    if (existingError && existingError.textContent == "") {
        existingError.textContent = errorText;
        return;
    }
}

function showErrorR(errorText) {
    const existingError = document.getElementById("errorR");

    if (existingError && existingError.textContent == "") {
        existingError.textContent = errorText;
        return;
    }
}

function removeErrors() {
    const existingErrorX = document.getElementById("errorX");
    const existingErrorY = document.getElementById("errorY");
    const existingErrorR = document.getElementById("errorR");

    if (existingErrorX) {
        existingErrorX.textContent = "";
    }
    if (existingErrorY) {
        existingErrorY.textContent = "";
    }
    if (existingErrorR) {
        existingErrorR.textContent = "";
    }
    return;
}