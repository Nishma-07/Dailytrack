
function showGreeting() {
    const hour = new Date().getHours();

    let greeting;

    if (hour < 12) {
        greeting = "Good Morning";
    } else if (hour < 17) {
        greeting = "Good Afternoon";
    } else {
        greeting = "Good Evening";
    }

    const name = localStorage.getItem("dailyTrackUser") || "there";

    document.getElementById("greeting").textContent =
        greeting + " " + name + " 💜";

    document.getElementById("currentDate").textContent =
        new Date().toLocaleDateString("en-IN", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric"
        });
}

function loadDashboard() {
    const tasks = JSON.parse(
        localStorage.getItem("dailyTrackTasks") || "[]"
    );

    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    const percent = total ? Math.round(completed / total * 100) : 0;

    const budget = Number(localStorage.getItem("monthlyBudget") || 0);

    const expenses = JSON.parse(
        localStorage.getItem("dailyTrackExpenses") || "[]"
    );

    const spent = expenses.reduce(
        (sum, expense) => sum + Number(expense.amount || 0), 0
    );

    document.getElementById("dashboardTasks").textContent = total;
    document.getElementById("dashboardCompleted").textContent = completed;
    document.getElementById("dashboardBudget").textContent =
        "₹" + budget.toFixed(2);

    document.getElementById("dashboardRemaining").textContent =
        "₹" + (budget - spent).toFixed(2);

    document.getElementById("taskProgressFill").style.width = percent + "%";

    document.getElementById("taskProgressText").textContent =
        percent + "% completed";

    const name = localStorage.getItem("dailyTrackUser") ||
        "Welcome to DailyTrack!";

    document.getElementById("dashboardProfileName").textContent = name;

    const picture = localStorage.getItem("dailyTrackProfilePicture");
    const image = document.getElementById("dashboardProfilePicture");

    if (picture) {
        image.src = picture;
        image.style.display = "block";
    } else {
        image.style.display = "none";
    }
}

document.addEventListener("DOMContentLoaded", function() {
    showGreeting();
    loadDashboard();
});
