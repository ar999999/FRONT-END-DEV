// Set target date
const targetDate = new Date("2025-12-31T23:59:59").getTime();

function updateCountdown() {
  const now = new Date().getTime();
  const diff = targetDate - now;

  if (diff <= 0) {
    document.querySelector(".countdown").innerHTML = "<h2>Time's up!</h2>";
    clearInterval(timer);
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  setTime("days", days);
  setTime("hours", hours);
  setTime("minutes", minutes);
  setTime("seconds", seconds);
}

function setTime(id, value) {
  const el = document.getElementById(id).querySelector(".number");
  if (el.textContent !== String(value).padStart(2, '0')) {
    el.classList.remove("flip-anim");
    void el.offsetWidth; // Trigger reflow
    el.textContent = String(value).padStart(2, '0');
    el.classList.add("flip-anim");
  }
}

const timer = setInterval(updateCountdown, 1000);
updateCountdown();
