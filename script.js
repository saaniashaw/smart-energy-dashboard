const currentUsageEl = document.getElementById("current-usage");
const billEl = document.getElementById("bill");

let unitCost = 8; // ₹ per kWh

function updateUsage() {
  let usage = (Math.random() * 5).toFixed(2); // random usage between 0–5 kWh
  currentUsageEl.textContent = `${usage} kWh`;

  // Estimate daily bill (usage * 24 hours * ₹ per kWh)
  let dailyBill = usage * 24 * unitCost;
  billEl.textContent = `₹${dailyBill.toFixed(2)}`;
}

// Run every 2 seconds
setInterval(updateUsage, 2000);
// Generate dummy data for 24 hours
let dailyData = Array.from({ length: 24 }, () => Math.floor(Math.random() * 5) + 1);

const dailyChart = new Chart(document.getElementById("dailyChart"), {
  type: "line",
  data: {
    labels: Array.from({ length: 24 }, (_, i) => i + ":00"),
    datasets: [{
      label: "kWh",
      data: dailyData,
      borderColor: "#0077b6",
      fill: true,
      backgroundColor: "rgba(0,119,182,0.2)"
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { display: true }
    }
  }
});
// Weekly Data (7 days)
let weeklyData = Array.from({ length: 7 }, () => Math.floor(Math.random() * 100) + 50);

const weeklyChart = new Chart(document.getElementById("weeklyChart"), {
  type: "bar",
  data: {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [{
      label: "kWh",
      data: weeklyData,
      backgroundColor: "#00b4d8"
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { display: true }
    }
  }
});
// Dark mode toggle
const darkToggle = document.getElementById("toggle-dark");
darkToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});
