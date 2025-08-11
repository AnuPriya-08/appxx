import { Line } from 'react-chartjs-2';
import { Chart, LineElement, CategoryScale, LinearScale, PointElement } from 'chart.js';

Chart.register(LineElement, CategoryScale, LinearScale, PointElement);

function TemperatureChart({ forecast }) {
  const data = {
    labels: forecast.map(day => day.date),
    datasets: [
      {
        label: 'Avg Temp (°F)',
        data: forecast.map(day => day.day.avgtemp_f),
        fill: false,
        borderColor: 'blue',
        tension: 0.3
      }
    ]
  };

  return (
    <div className="chart">
      <h3>Temperature</h3>
      <Line data={data} />
    </div>
  );
}

export default TemperatureChart;
