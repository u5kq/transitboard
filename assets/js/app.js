const clock = document.querySelector("#local-clock");
const date = document.querySelector("#local-date");

function updateClock() {
  const now = new Date();
  if (clock) clock.textContent = new Intl.DateTimeFormat("ja-JP", {
    timeZone: "Asia/Tokyo", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false
  }).format(now);
  if (date) date.textContent = new Intl.DateTimeFormat("ja-JP", {
    timeZone: "Asia/Tokyo", year: "numeric", month: "2-digit", day: "2-digit", weekday: "short"
  }).format(now);
}

updateClock();
window.setInterval(updateClock, 1000);

document.querySelectorAll('.primary-nav a[href^="#"]').forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".primary-nav .nav-link").forEach((item) => item.classList.remove("active"));
    link.classList.add("active");
  });
});