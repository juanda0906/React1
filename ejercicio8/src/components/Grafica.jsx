import "../styles/Grafica.css";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const datos = {
  labels: ["Assigned", "In-repair", "Ordered", "Pending"],
  datasets: [
    {
      data: [15, 8, 14, 15],
      backgroundColor: ["#7986cb", "#81c784", "#aed581", "#4db6ac"],
      borderWidth: 1,
    },
  ],
};

function Grafica() {
  return (
    <div className="grafica-contenedor">
      <h3>Statistics by Hardware Status</h3>
      <div className="grafica">
        <Pie data={datos} />
      </div>
    </div>
  );
}

export default Grafica;