const daty2021 = [], value2021 = [];
const daty2022 = [], value2022 = [];
const daty2023 = [], value2023 = [];
const daty2024 = [], value2024 = [];
const daty2025 = [], value2025 = [];
const daty2026 = [], value2026 = [];

// 2021
fetch("https://api.nbp.pl/api/exchangerates/rates/A/USD/2021-01-01/2021-12-31/?format=json")
    .then(res => res.json())
    .then(data => {
        data.rates.forEach(day => { daty2021.push(day.effectiveDate); value2021.push(day.mid); });
        // 2022
        return fetch("https://api.nbp.pl/api/exchangerates/rates/A/USD/2022-01-01/2022-12-31/?format=json");
    })
    .then(res => res.json())
    .then(data => {
        data.rates.forEach(day => { daty2022.push(day.effectiveDate); value2022.push(day.mid); });
        // 2023
        return fetch("https://api.nbp.pl/api/exchangerates/rates/A/USD/2023-01-01/2023-12-31/?format=json");
    })
    .then(res => res.json())
    .then(data => {
        data.rates.forEach(day => { daty2023.push(day.effectiveDate); value2023.push(day.mid); });
        // 2024
        return fetch("https://api.nbp.pl/api/exchangerates/rates/A/USD/2024-01-01/2024-12-31/?format=json");
    })
    .then(res => res.json())
    .then(data => {
        data.rates.forEach(day => { daty2024.push(day.effectiveDate); value2024.push(day.mid); });
        // 2025
        return fetch("https://api.nbp.pl/api/exchangerates/rates/A/USD/2025-01-01/2025-12-31/?format=json");
    })
    .then(res => res.json())
    .then(data => {
        data.rates.forEach(day => { daty2025.push(day.effectiveDate); value2025.push(day.mid); });
        // 2026 - ostatnie 30 dni
        return fetch("https://api.nbp.pl/api/exchangerates/rates/A/USD/last/30/?format=json");
    })
    .then(res => res.json())
    .then(data => {
        data.rates.forEach(day => { daty2026.push(day.effectiveDate); value2026.push(day.mid); });

        // rysujemy wykres po pobraniu wszystkich lat
        const ctx = document.getElementById("currencyDolar").getContext("2d");
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: daty2021, 
                datasets: [
                    { label: "USD/PLN 2021", data: value2021, borderColor: "red", borderWidth: 2, pointRadius: 0 },
                    { label: "USD/PLN 2022", data: value2022, borderColor: "green", borderWidth: 2, pointRadius: 0 },
                    { label: "USD/PLN 2023", data: value2023, borderColor: "blue", borderWidth: 2, pointRadius: 0 },
                    { label: "USD/PLN 2024", data: value2024, borderColor: "orange", borderWidth: 2, pointRadius: 0 },
                    { label: "USD/PLN 2025", data: value2025, borderColor: "purple", borderWidth: 2, pointRadius: 0 },
                    { label: "USD/PLN 2026", data: value2026, borderColor: "yellow", borderWidth: 2, pointRadius: 0 }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    x: { grid: { color: 'white' }, ticks: { color: 'white' } },
                    y: { grid: { color: 'white' }, ticks: { color: 'white' } }
                }
            }
        });
    });