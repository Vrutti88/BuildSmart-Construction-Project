import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function Reports()
{
return(

<div className="flex">

<Sidebar/>

<div className="ml-64 w-full">

<Navbar/>

<div className="p-8">

<h2 className="text-3xl font-bold">
Reports
</h2>

<div className="bg-white p-5 mt-5 shadow">

Monthly Reports

</div>

</div>

</div>

</div>

)
}

export default Reports;