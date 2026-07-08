// NextGen QA - chart.js
// Requires Chart.js CDN:
// <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>

document.addEventListener("DOMContentLoaded", () => {

    const canvas = document.getElementById("salaryChart");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    new Chart(ctx, {
        type: "line",
        data: {
            labels: [
                "Manual Testing",
                "Selenium",
                "Cypress",
                "Playwright",
                "AI Testing"
            ],
            datasets: [{
                label: "Industry Demand (Illustrative)",
                data: [35, 58, 74, 95, 100],
                tension: 0.4,
                fill: true,
                borderWidth: 3,
                borderColor: "#2563eb",
                backgroundColor: "rgba(37,99,235,0.12)",
                pointRadius: 5,
                pointHoverRadius: 7
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    displayColors: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        callback: (v) => v + "%"
                    }
                }
            }
        }
    });

});
