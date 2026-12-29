// Get the safety checklist form
const form = document.getElementById("safety-form");

// Check that the form exists on the current page
if (form) {
    form.addEventListener("submit", checkSafety);
}

// Calculate and display checklist results
function checkSafety(event) {
    event.preventDefault();

    const checked = form.querySelectorAll("input:checked").length;
    const total = form.querySelectorAll("input[type='checkbox']").length;

    // Display the number of completed safety habits
    document.getElementById("checklist-result").textContent =
        "You practice " + checked + " out of " + total + " safety habits.";
}