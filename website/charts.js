// Line Chart – Cost Projection
new Chart(document.getElementById('costChart'), {
    type: 'line',
    data: {
        labels: ["0", "5", "10", "15", "20", "25"],
        datasets: [
            {
                label: "Fossil Fuel Costs ($)",
                data: [0, 500000, 1100000, 1900000, 2700000, 3500000],
                borderColor: "#1f1f1f",
                tension: 0.4
            },
            {
                label: "Renewable Costs ($)",
                data: [450000, 450000, 450000, 450000, 450000, 450000],
                borderColor: "#2e6d41",
                tension: 0.4
            }
        ]
    }
});

// Bar Chart – Emissions
new Chart(document.getElementById('emissionChart'), {
    type: 'bar',
    data: {
        labels: ["Before", "After"],
        datasets: [{
            data: [100, 48],
            backgroundColor: ["#1f1f1f", "#2e6d41"]
        }]
    }
});

// Donut Chart – Energy Mix
new Chart(document.getElementById('energyMixChart'), {
    type: 'doughnut',
    data: {
        labels: ["Coal", "Natural Gas", "Renewables"],
        datasets: [{
            data: [45, 35, 20],
            backgroundColor: ["#444", "#777", "#2e6d41"]
        }]
    }
});
