import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import DashboardCard from "../components/DashboardCard";

function Dashboard() {

  const stats = {

    projects:12,
    tasks:58,
    materials:34,
    approvals:7

  };

  return(

    <div className="flex">

      <Sidebar />

      <div className="ml-64 w-full">

        <Navbar />

        <div className="p-8">

          <h2 className="text-3xl font-bold mb-6">

            Dashboard

          </h2>

          <div className="grid grid-cols-4 gap-6">

            <DashboardCard
              title="Projects"
              value={stats.projects}
            />

            <DashboardCard
              title="Tasks"
              value={stats.tasks}
            />

            <DashboardCard
              title="Materials"
              value={stats.materials}
            />

            <DashboardCard
              title="Pending Approvals"
              value={stats.approvals}
            />

          </div>

          <div className="mt-8 grid grid-cols-2 gap-6">

            <div className="bg-white shadow rounded-lg p-5">

              <h3 className="font-bold mb-4">

                Recent Projects

              </h3>

              <table>

                <thead>

                  <tr>

                    <th>Name</th>
                    <th>Status</th>

                  </tr>

                </thead>

                <tbody>

                  <tr>

                    <td>Mumbai Metro</td>
                    <td>Active</td>

                  </tr>

                  <tr>

                    <td>Bridge Project</td>
                    <td>Planning</td>

                  </tr>

                  <tr>

                    <td>Commercial Tower</td>
                    <td>Completed</td>

                  </tr>

                </tbody>

              </table>

            </div>

            <div className="bg-white shadow rounded-lg p-5">

              <h3 className="font-bold mb-4">

                System Status

              </h3>

              <div className="space-y-4">

                <div className="flex justify-between">

                  <span>Server</span>

                  <span className="text-green-600">

                    Online

                  </span>

                </div>

                <div className="flex justify-between">

                  <span>Database</span>

                  <span className="text-green-600">

                    Connected

                  </span>

                </div>

                <div className="flex justify-between">

                  <span>S3 Storage</span>

                  <span className="text-green-600">

                    Active

                  </span>

                </div>

                <div className="flex justify-between">

                  <span>CloudWatch</span>

                  <span className="text-green-600">

                    Monitoring

                  </span>

                </div>

              </div>

            </div>

          </div>

          <div className="bg-white shadow rounded-lg p-5 mt-8">

            <h3 className="font-bold mb-4">

              BuildSmart Overview

            </h3>

            <p>

              BuildSmart is a cloud-based construction
              project management platform hosted on AWS.

              It provides project management,
              task assignment, workflow approvals,
              material tracking, cloud storage,
              monitoring and analytics.

            </p>

          </div>

        </div>

      </div>

    </div>

  );

}

export default Dashboard;