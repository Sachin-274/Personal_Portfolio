// Hover menu (tap on touch screens, Enter or Space on keyboard)
const menu = document.getElementById("menu");
const menuBtn = document.getElementById("menuBtn");
if (menu && menuBtn) {
  const setMenu = open => {
    menu.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", open);
  };
  let pointer = "";
  menu.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") setMenu(true); });
  menu.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") setMenu(false); });
  menuBtn.addEventListener("pointerdown", e => { pointer = e.pointerType; });
  menuBtn.addEventListener("click", e => {
    const mouse = e.detail > 0 && pointer === "mouse";
    setMenu(mouse || !menu.classList.contains("open"));
  });
  menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));
  menu.addEventListener("focusout", e => { if (e.relatedTarget && !menu.contains(e.relatedTarget)) setMenu(false); });
  document.addEventListener("pointerdown", e => { if (!menu.contains(e.target)) setMenu(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
}

// Theme switcher
const themeBtn = document.getElementById("themeBtn");
themeBtn?.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeBtn.textContent = document.body.classList.contains("dark") ? "Light Mode" : "Dark Mode";
});

const chartText = "#64748b";
const chartGrid = "rgba(100,116,139,.16)";
Chart.defaults.font.family = "'DM Sans', Arial, sans-serif";
Chart.defaults.color = chartText;

const percentageCanvas = document.getElementById("percentageChart");
if (percentageCanvas) new Chart(percentageCanvas, {
  type: "bar",
  data: {
    labels: ["10th SSC", "12th HSC", "BSc"],
    datasets: [{ label: "Percentage", data: [83.6,57.83,64.29],
      backgroundColor: ["#231995", "#e82c6b", "#af471e"], borderRadius: 8, maxBarThickness: 58 }]
  },
  options: { responsive: true, maintainAspectRatio: true, plugins: { legend: { display: false } },
    scales: { y: { beginAtZero: true, max: 100, grid: { color: chartGrid } }, x: { grid: { display: false } } } }
});

const cgpaCanvas = document.getElementById("cgpaChart");
if (cgpaCanvas) new Chart(cgpaCanvas, {
  type: "bar",
  data: { labels: ["MCA Semester 1", "MCA Semester 2"], datasets: [{ label: "CGPA", data: [7.55, 8.17],
    backgroundColor: ["#48289a", "#b82858"], borderRadius: 8, maxBarThickness: 65 }] },
  options: { responsive: true, scales: { y: { beginAtZero: true, max: 10, grid: { color: chartGrid } }, x: { grid: { display: false } } } }
});

// Counts use the eight uploaded certificate documents, not the unverified items listed in the old portfolio.
const categoryCanvas = document.getElementById("certificateCategoryChart");
if (categoryCanvas) new Chart(categoryCanvas, {
  type: "doughnut",
  data: { labels: ["Technical training / assessment", "Participation / competition"],
    datasets: [{ data: [6, 3], backgroundColor: ["#c2416b", "#7257b5"], borderWidth: 3, borderColor: "#ffffff" }] },
  options: { responsive: true, cutout: "62%", plugins: { legend: { position: "bottom", labels: { padding: 16, usePointStyle: true } } } }
});

const timelineCanvas = document.getElementById("certificateTimelineChart");
if (timelineCanvas) new Chart(timelineCanvas, {
  type: "bar",
  data: { labels: ["2022–23", "2023", "2024", "2026"], datasets: [{ label: "Uploaded certificates", data: [2, 2, 3, 1],
    backgroundColor: ["#7257b5", "#c2416b", "#e8865f", "#b18ad8"], borderRadius: 8, maxBarThickness: 55 }] },
  options: { responsive: true, plugins: { legend: { display: false } },
    scales: { y: { beginAtZero: true, ticks: { stepSize: 1 }, grid: { color: chartGrid } }, x: { grid: { display: false } } } }
});

// const edaCanvas = document.getElementById("edaModuleChart");
// if (edaCanvas) new Chart(edaCanvas, {
//   type: "bar",
//   data: { labels: ["M001", "M002", "M003", "M004", "M005"], datasets: [
//     { label: "Module score (%)", data: [60, 70, 60, 90, 70], backgroundColor: ["#d98aa3", "#c2416b", "#d98aa3", "#c3911f", "#c2416b"], borderRadius: 7, maxBarThickness: 62 }
//   ] },
//   options: { responsive: true, plugins: { legend: { display: false }, tooltip: { callbacks: { label: ctx => `${ctx.raw}% (${[12,14,12,18,14][ctx.dataIndex]} / 20 marks)` } } },
//     scales: { y: { beginAtZero: true, max: 100, ticks: { callback: value => value + "%" }, grid: { color: chartGrid } }, x: { grid: { display: false } } } }
// });

