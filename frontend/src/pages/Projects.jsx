import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function Projects()
{
return(

<div className="flex">

<Sidebar/>

<div className="ml-64 w-full">

<Navbar/>

<div className="p-8">

<h2 className="text-3xl font-bold mb-5">
Projects
</h2>

<table className="w-full bg-white shadow">

<thead>

<tr className="bg-gray-200">

<th className="p-3">Project</th>
<th>Status</th>
<th>Budget</th>

</tr>

</thead>

<tbody>

<tr>

<td className="p-3">
Metro Construction
</td>

<td>
Active
</td>

<td>
₹5 Cr
</td>

</tr>

</tbody>

</table>

</div>

</div>

</div>

)
}

export default Projects;