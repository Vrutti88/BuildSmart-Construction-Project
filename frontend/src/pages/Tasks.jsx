import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function Tasks()
{
return(

<div className="flex">

<Sidebar/>

<div className="ml-64 w-full">

<Navbar/>

<div className="p-8">

<h2 className="text-3xl font-bold">
Tasks
</h2>

<div className="bg-white p-5 mt-5 shadow">

<ul>

<li>Foundation Work</li>
<li>Electrical Wiring</li>
<li>Roof Installation</li>

</ul>

</div>

</div>

</div>

</div>

)
}

export default Tasks;