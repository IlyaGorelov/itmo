const modal = document.getElementById("clearModal");
const openButton = document.getElementById("openClearModal");
const cancelButton = document.getElementById("cancelClear");

function openModal() {
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    cancelButton.focus();
}

function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    openButton.focus();
}

openButton.addEventListener("click", openModal);
cancelButton.addEventListener("click", closeModal);

modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        closeModal();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("is-open")) {
        closeModal();
    }
});