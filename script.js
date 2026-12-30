const monthlyButton = document.getElementById("monthly");
const yearlyButton = document.getElementById("yearly");

const prices = document.querySelectorAll(".amount");
const units = document.querySelectorAll(".unit");

function setPeriod(period) {

    prices.forEach(function (price) {
        price.textContent = price.dataset[period];
    });

    units.forEach(function (unit) {
        unit.textContent =
            period === "monthly" ? "/ month" : "/ year";
    });

    monthlyButton.classList.toggle(
        "active",
        period === "monthly"
    );

    yearlyButton.classList.toggle(
        "active",
        period === "yearly"
    );

    monthlyButton.setAttribute(
        "aria-pressed",
        String(period === "monthly")
    );

    yearlyButton.setAttribute(
        "aria-pressed",
        String(period === "yearly")
    );
}

monthlyButton.addEventListener("click", function () {
    setPeriod("monthly");
});

yearlyButton.addEventListener("click", function () {
    setPeriod("yearly");
});

// Display monthly prices when the page loads.
setPeriod("monthly");

// Plan button interaction
const planButtons = document.querySelectorAll(".plan-btn");

planButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const planName = button.closest(".card").querySelector("h2").textContent;

        alert("You selected the " + planName + " plan!");
    });
});