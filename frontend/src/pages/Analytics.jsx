import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import {
Chart as ChartJS,
CategoryScale,
LinearScale,
BarElement,
ArcElement,
Title,
Tooltip,
Legend
}
from "chart.js";

import {
Bar,
Pie
}
from "react-chartjs-2";

ChartJS.register(
CategoryScale,
LinearScale,
BarElement,
ArcElement,
Title,
Tooltip,
Legend
);

function Analytics(){

  const projectData={

    labels:[
      "Active",
      "Completed",
      "Delayed"
    ],

    datasets:[
      {
        label:"Projects",

        data:[
          12,
          7,
          3
        ]
      }
    ]

  };

  const taskData={

    labels:[
      "Completed",
      "Pending",
      "In Progress"
    ],

    datasets:[
      {
        data:[
          20,
          8,
          14
        ]
      }
    ]

  };

  return(

    <div className="flex">

      <Sidebar/>

      <div className="ml-64 w-full">

        <Navbar/>

        <div className="p-8">

          <h2 className="text-3xl font-bold mb-5">

            Analytics

          </h2>

          <div className="grid grid-cols-2 gap-6">

            <div className="bg-white p-5 rounded shadow">

              <h3 className="font-bold mb-4">

                Project Status

              </h3>

              <Bar data={projectData}/>

            </div>

            <div className="bg-white p-5 rounded shadow">

              <h3 className="font-bold mb-4">

                Task Progress

              </h3>

              <Pie data={taskData}/>

            </div>

          </div>

        </div>

      </div>

    </div>

  );

}

export default Analytics;