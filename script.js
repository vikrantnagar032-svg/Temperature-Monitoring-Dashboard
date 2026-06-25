
const deviceData = {};
let chart = null;

document.getElementById("csvFile").addEventListener("change", function (e) {

    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = function (event) {
        parseCSV(event.target.result);
    };

    reader.readAsText(file);
});

function parseCSV(csv) {

    Object.keys(deviceData).forEach(key => delete deviceData[key]);

    const rows = csv.trim().split(/\r?\n/);

    const headers = rows[0].split(",");

    const sensorHeaders = headers.slice(3);

    deviceData["Device1"] = {
        labels: [],
        sensors: {}
    };

    sensorHeaders.forEach(sensor => {
        deviceData["Device1"].sensors[sensor] = [];
    });

    rows.slice(1).forEach(row => {

        const cols = row.split(",");

        if (cols.length < headers.length) return;

        deviceData["Device1"].labels.push(cols[2]);

        sensorHeaders.forEach((sensor, index) => {

            const value = Number(cols[index + 3]);

            deviceData["Device1"].sensors[sensor].push(value);
        });
    });

    populateDevices();
}

function populateDevices() {

    const select = document.getElementById("deviceSelect");

    select.innerHTML = "";

    Object.keys(deviceData).forEach(device => {

        const option = document.createElement("option");

        option.value = device;
        option.textContent = device;

        select.appendChild(option);
    });

    if (select.options.length > 0) {
        loadDevice(select.value);
    }
}

document.getElementById("deviceSelect")
    .addEventListener("change", function () {

        if (this.value) {
            loadDevice(this.value);
        }
    });

function loadDevice(deviceId) {

    const d = deviceData[deviceId];

    if (!d) return;

    document.getElementById("deviceName").textContent = deviceId;

    document.getElementById("lastTime").textContent =
        d.labels[d.labels.length - 1];

    const allTemps = [];

    Object.values(d.sensors).forEach(arr => {
        allTemps.push(...arr);
    });

    document.getElementById("currentTemp").textContent =
        allTemps[allTemps.length - 1].toFixed(2) + " °C";

    document.getElementById("maxTemp").textContent =
        Math.max(...allTemps).toFixed(2) + " °C";

    document.getElementById("minTemp").textContent =
        Math.min(...allTemps).toFixed(2) + " °C";

    document.getElementById("totalRecords").textContent =
        d.labels.length;

    if (chart) {
        chart.destroy();
    }

    const datasets = [];

    Object.keys(d.sensors).forEach(sensorName => {

        datasets.push({
            label: sensorName,
            data: d.sensors[sensorName],
            borderWidth: 2,
            fill: false
        });
    });

    chart = new Chart(
        document.getElementById("tempChart"),
        {
            type: "line",
            data: {
                labels: d.labels,
                datasets: datasets
            },
            options: {
                responsive: true,
                interaction: {
                    mode: "index",
                    intersect: false
                },
                plugins: {
                    title: {
                        display: true,
                        text: "Temperature Trend"
                    }
                }
            }
        }
    );
}