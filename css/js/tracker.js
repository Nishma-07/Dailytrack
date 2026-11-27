
let expenses = JSON.parse(
    localStorage.getItem("dailyTrackExpenses") || "[]"
);

function formatMoney(amount) {
    return "₹" + Number(amount).toFixed(2);
}

function saveExpenses() {
    localStorage.setItem("dailyTrackExpenses", JSON.stringify(expenses));
}

function saveBudget() {
    const budget = Number(document.getElementById("budgetInput").value);

    if (!Number.isFinite(budget) || budget < 0) {
        alert("Enter a valid budget!");
        return;
    }

    localStorage.setItem("monthlyBudget", budget);
    updateBudget();
    alert("Budget saved! 💜");
}

function updateBudget() {
    const budget = Number(localStorage.getItem("monthlyBudget") || 0);

    const spent = expenses.reduce(
        (sum, expense) => sum + Number(expense.amount), 0
    );

    document.getElementById("budgetInput").value =
        budget || "";

    document.getElementById("totalBudget").textContent = formatMoney(budget);
    document.getElementById("totalSpent").textContent = formatMoney(spent);
    document.getElementById("remainingBalance").textContent =
        formatMoney(budget - spent);
}

function addExpense() {
    const name = document.getElementById("expenseName").value.trim();
    const amount = Number(document.getElementById("expenseAmount").value);
    const category = document.getElementById("expenseCategory").value;

    if (!name || !Number.isFinite(amount) || amount <= 0) {
        alert("Enter a valid expense name and amount!");
        return;
    }

    expenses.unshift({
        id: Date.now(),
        name: name,
        amount: amount,
        category: category
    });

    saveExpenses();

    document.getElementById("expenseName").value = "";
    document.getElementById("expenseAmount").value = "";

    displayExpenses();
    updateBudget();
}

function displayExpenses() {
    const list = document.getElementById("expenseList");
    list.innerHTML = "";

    expenses.forEach(expense => {
        const li = document.createElement("li");

        const text = document.createElement("span");
        text.textContent =
            expense.name + " - " + expense.category + " - " +
            formatMoney(expense.amount);

        const button = document.createElement("button");
        button.textContent = "Delete";

        button.addEventListener("click", () => {
            expenses = expenses.filter(item => item.id !== expense.id);
            saveExpenses();
            displayExpenses();
            updateBudget();
        });

        li.append(text, button);
        list.appendChild(li);
    });
}

function saveGoal() {
    const goal = Number(document.getElementById("goalInput").value);
    const saved = Number(document.getElementById("savedInput").value);

    if (!Number.isFinite(goal) || !Number.isFinite(saved) ||
        goal < 0 || saved < 0) {
        alert("Enter valid savings amounts!");
        return;
    }

    localStorage.setItem("savingsGoal", goal);
    localStorage.setItem("savedAmount", saved);

    updateSavings();
    alert("Savings goal saved! 💜");
}

function updateSavings() {
    const goal = Number(localStorage.getItem("savingsGoal") || 0);
    const saved = Number(localStorage.getItem("savedAmount") || 0);

    document.getElementById("goalInput").value = goal || "";
    document.getElementById("savedInput").value = saved || "";

    document.getElementById("savingsAmount").textContent =
        formatMoney(saved) + " / " + formatMoney(goal);

    const percent = goal > 0
        ? Math.min(100, Math.round(saved / goal * 100))
        : 0;

    document.getElementById("progressFill").style.width = percent + "%";
    document.getElementById("progressText").textContent =
        percent + "% completed";
}

document.addEventListener("DOMContentLoaded", function() {
    displayExpenses();
    updateBudget();
    updateSavings();
});
