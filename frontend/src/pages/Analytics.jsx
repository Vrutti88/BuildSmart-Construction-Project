import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import {
Chart as ChartJS,
CategoryScale,
LinearScale,
BarElement,
Title,
Tooltip,
Legend
}
from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
CategoryScale,
LinearScale,
BarElement,
Title,
Tooltip,
Legend
);

function Analytics()
{
const data={

labels:[
"Jan",
"Feb",
"Mar",
"Apr"
],

datasets:[
{
label:"Revenue",

data:[
12,
18,
22,
30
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

<div className="bg-white p-5">

<Bar data={data}/>

</div>

</div>

</div>

</div>

)
}

export default Analytics;