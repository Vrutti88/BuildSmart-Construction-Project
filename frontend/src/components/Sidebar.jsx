import { Link } from "react-router-dom";

import {
 FaHome,
 FaProjectDiagram,
 FaTasks,
 FaBoxes,
 FaFileUpload,
 FaCheckCircle,
 FaChartBar
} from "react-icons/fa";

function Sidebar() {
  return (
    <div className="w-64 bg-slate-900 text-white h-screen fixed">

      <div className="p-6 border-b border-slate-700">

        <h1 className="text-2xl font-bold">
          BuildSmart
        </h1>

      </div>

      <ul className="mt-6">

        <li>
          <Link
            to="/"
            className="flex items-center gap-3 p-4 hover:bg-slate-800"
          >
            <FaHome />
            Dashboard
          </Link>
        </li>

        <li>
          <Link
            to="/projects"
            className="flex items-center gap-3 p-4 hover:bg-slate-800"
          >
            <FaProjectDiagram />
            Projects
          </Link>
        </li>

        <li>
          <Link
            to="/tasks"
            className="flex items-center gap-3 p-4 hover:bg-slate-800"
          >
            <FaTasks />
            Tasks
          </Link>
        </li>

        <li>
          <Link
            to="/materials"
            className="flex items-center gap-3 p-4 hover:bg-slate-800"
          >
            <FaBoxes />
            Materials
          </Link>
        </li>

        <li>
          <Link
            to="/documents"
            className="flex items-center gap-3 p-4 hover:bg-slate-800"
          >
            <FaFileUpload />
            Documents
          </Link>
        </li>

        <li>
          <Link
            to="/approvals"
            className="flex items-center gap-3 p-4 hover:bg-slate-800"
          >
            <FaCheckCircle />
            Approvals
          </Link>
        </li>

        <li>
          <Link
            to="/analytics"
            className="flex items-center gap-3 p-4 hover:bg-slate-800"
          >
            <FaChartBar />
            Analytics
          </Link>
        </li>

      </ul>
    </div>
  );
}

export default Sidebar;