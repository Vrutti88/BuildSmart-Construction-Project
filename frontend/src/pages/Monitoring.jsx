import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import api from "../services/api";

function Monitoring() {

  const [monitor, setMonitor] = useState({});

  useEffect(() => {
    loadMonitoring();
  }, []);

  const loadMonitoring = async () => {

    try {

      const res =
      await api.get("/monitoring");

      setMonitor(res.data);

    }
    catch(error){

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

            Monitoring Dashboard

          </h1>

          <div className="grid grid-cols-4 gap-5">

            <div className="bg-white p-5 rounded shadow">

              <h3>CPU Usage</h3>

              <p className="text-3xl font-bold">

                {monitor.cpu}%

              </p>

            </div>

            <div className="bg-white p-5 rounded shadow">

              <h3>Memory Usage</h3>

              <p className="text-3xl font-bold">

                {monitor.memory}%

              </p>

            </div>

            <div className="bg-white p-5 rounded shadow">

              <h3>Disk Usage</h3>

              <p className="text-3xl font-bold">

                {monitor.disk}%

              </p>

            </div>

            <div className="bg-white p-5 rounded shadow">

              <h3>Server Status</h3>

              <p className="text-green-600 text-xl font-bold">

                {monitor.status}

              </p>

            </div>

          </div>

          <div className="bg-white p-5 rounded shadow mt-6">

            <h3 className="font-bold">

              CloudWatch Monitoring

            </h3>

            <p className="mt-2">

              AWS CloudWatch Dashboard Active

            </p>

          </div>

          <div className="bg-white p-5 rounded shadow mt-6">

            <h3 className="font-bold">

              SNS Alerts

            </h3>

            <p className="mt-2">

              Alert Topic Configured

            </p>

          </div>

        </div>

      </div>

    </div>

  );

}

export default Monitoring;