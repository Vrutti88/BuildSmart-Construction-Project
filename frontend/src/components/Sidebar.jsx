import { Link } from "react-router-dom";

function Sidebar()
{
return(

<div className="w-64 h-screen bg-gray-900 text-white fixed">

<div className="p-6 text-2xl font-bold border-b">

BuildSmart

</div>

<ul className="mt-5">

<li className="p-4 hover:bg-gray-700">
<Link to="/">Dashboard</Link>
</li>

<li className="p-4 hover:bg-gray-700">
<Link to="/projects">Projects</Link>
</li>

<li className="p-4 hover:bg-gray-700">
<Link to="/tasks">Tasks</Link>
</li>

<li className="p-4 hover:bg-gray-700">
<Link to="/reports">Reports</Link>
</li>

<li className="p-4 hover:bg-gray-700">
<Link to="/analytics">Analytics</Link>
</li>

</ul>

</div>

)
}

export default Sidebar;