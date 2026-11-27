import { redrawGraphWithResults, initCanvas } from "./graph.js";
import { initResultsTable } from "./results.js";
import { initForm } from "./form.js";

const form = document.getElementById("myForm");
const canvas = document.getElementById("myCanvas");
const rInput = document.getElementById("r");
const yInput = document.getElementById("y");

initCanvas(canvas, rInput, yInput, form);

initResultsTable();

initForm(form);

document.getElementById("nextR").addEventListener(
    "click",
    redrawGraphWithResults
);

document.querySelectorAll('input[name="x"]').forEach((input) => {
    input.addEventListener("change", redrawGraphWithResults);
});

yInput.addEventListener("input", (event) => {
    event.target.value = event.target.value.replace(/[a-zA-ZА-Яа-я]/g, "");
    redrawGraphWithResults();
});

