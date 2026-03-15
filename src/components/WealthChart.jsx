"use client"

import {
Chart as ChartJS,
LineElement,
CategoryScale,
LinearScale,
PointElement,
Tooltip,
Legend
} from "chart.js"

import { Line } from "react-chartjs-2"

ChartJS.register(
LineElement,
CategoryScale,
LinearScale,
PointElement,
Tooltip,
Legend
)

export default function WealthChart({ dataPoints }) {

const data = {
labels: dataPoints.map((_, i) => `Year ${i + 1}`),

datasets: [
{
label: "Wealth Growth",
data: dataPoints,
borderColor: "#36A2EB",
backgroundColor: "rgba(54,162,235,0.2)",
tension: 0.4
}
]
}

const options = {
responsive: true,
plugins: {
legend: {
display: true
}
}
}

return (
<div style={{marginTop:"40px"}}>
<Line data={data} options={options}/>
</div>
)

}