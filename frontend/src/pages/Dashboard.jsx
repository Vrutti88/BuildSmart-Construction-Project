import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import DashboardCard from "../components/DashboardCard";

function Dashboard()
{
return(

<div className="flex">

<Sidebar/>

<div className="ml-64 w-full">

<Navbar/>

<div className="p-8">

<div className="grid grid-cols-4 gap-6">

<DashboardCard
title="Projects"
value="12"
/>

<DashboardCard
title="Engineers"
value="48"
/>

<DashboardCard
title="Tasks"
value="216"
/>

<DashboardCard
title="Revenue"
value="₹4.2 Cr"
/>

</div>

</div>

</div>

</div>

)
}

export default Dashboard;