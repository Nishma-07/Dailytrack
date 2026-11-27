
const quotes = [
    {
        text: "Believe in yourself. You are capable of amazing things!",
        author: "DailyTrack 💜"
    },
    {
        text: "Small progress is still progress. Keep going!",
        author: "Unknown"
    },
    {
        text: "Your future is created by what you do today.",
        author: "DailyTrack 💜"
    },
    {
        text: "Dream big, work hard, stay focused.",
        author: "DailyTrack 💜"
    },
    {
        text: "Don't stop until you are proud.",
        author: "Unknown"
    },
    {
        text: "Every day is a new opportunity to improve.",
        author: "DailyTrack 💜"
    },
    {
        text: "Success is the sum of small efforts repeated daily.",
        author: "DailyTrack 💜"
    }
];

function loadDailyQuote() {
    const today = new Date();

    const dayNumber = Math.floor(
        (today - new Date(today.getFullYear(), 0, 0)) /
        (1000 * 60 * 60 * 24)
    );

    const quote = quotes[dayNumber % quotes.length];

    document.getElementById("dailyQuote").textContent =
        '"' + quote.text + '"';

    document.getElementById("quoteAuthor").textContent =
        "— " + quote.author;
}

document.addEventListener("DOMContentLoaded", loadDailyQuote);
