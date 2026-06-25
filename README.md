# Temperature Monitoring Dashboard

A simple web-based dashboard for monitoring temperature sensor data from CSV files.

## Dashboard Preview

![Dashboard Screenshot](Screenshot.png)

## Features

- Upload CSV files
- Display temperature records
- Show:
  - Current Temperature
  - Maximum Temperature
  - Minimum Temperature
  - Total Records
  - Last Record Time
- Interactive line chart using Chart.js
- Responsive dashboard layout

## Project Structure

```
temperature-dashboard/
│
├── index.html
├── style.css
├── script.js
├── sample-data.csv
├── Screenshot.png
└── README.md
```

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Chart.js


## CSV Format

The application expects CSV files in the following format:

```csv
Date,Day,Time,Sensor1,Sensor2,Sensor3
2025-01-01,Monday,10:00,25.1,26.2,24.8
2025-01-01,Monday,11:00,25.6,26.5,25.1
```

## How to Run

1. Clone the repository

```bash
git clone https://github.com/vikrantnagar032-svg/Temperature-Monitoring-Dashboard.git
```

2. Open `index.html` in your browser.

3. Upload a CSV file.

4. View temperature statistics and charts.

## Author

**Vikrant Nagar**
