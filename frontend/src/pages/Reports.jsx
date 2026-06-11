import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import api from "../services/api";

function Reports() {

  const [report, setReport] = useState({});

  useEffect(() => {
    fetchReport();
  }, []);

  const fetchReport = async () => {
    try {

      const res = await api.get("/reports");

      setReport(res.data);

    } catch (error) {

      console.log(error);

    }
  };

  return (

    <div className="flex">

      <Sidebar />

      <div className="ml-64 w-full">

        <Navbar />

        <div className="p-8">

          <h1 className="text-3xl font-bold mb-6">
            Executive Reports
          </h1>

          <div className="grid grid-cols-4 gap-4">

            <div className="bg-white p-5 rounded shadow">
              <h3>Total Projects</h3>
              <p className="text-3xl font-bold">
                {report.totalProjects}
              </p>
            </div>

            <div className="bg-white p-5 rounded shadow">
              <h3>Completed Projects</h3>
              <p className="text-3xl font-bold">
                {report.completedProjects}
              </p>
            </div>

            <div className="bg-white p-5 rounded shadow">
              <h3>Pending Approvals</h3>
              <p className="text-3xl font-bold">
                {report.pendingApprovals}
              </p>
            </div>

            <div className="bg-white p-5 rounded shadow">
              <h3>Total Budget</h3>
              <p className="text-3xl font-bold">
                ₹{report.totalBudget}
              </p>
            </div>

          </div>

        </div>

      </div>

    </div>

  );

}

export default Reports;