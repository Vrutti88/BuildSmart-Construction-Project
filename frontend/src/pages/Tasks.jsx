import { useState,useEffect } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import api from "../services/api";

function Tasks(){

  const [tasks,setTasks] = useState([]);

  const [form,setForm] = useState({

    task_name:"",
    assigned_to:"",
    status:"Pending"

  });

  const getTasks = async()=>{

    const res =
    await api.get("/tasks");

    setTasks(res.data);

  };

  useEffect(()=>{

    getTasks();

  },[]);

  const addTask = async(e)=>{

    e.preventDefault();

    await api.post(
      "/tasks",
      form
    );

    getTasks();

  };

  return(

    <div className="flex">

      <Sidebar/>

      <div className="ml-64 w-full">

        <Navbar/>

        <div className="p-8">

          <h2 className="text-3xl font-bold mb-5">

            Tasks

          </h2>

          <div className="bg-white p-5 rounded shadow mb-6">

            <form
              onSubmit={addTask}
              className="grid grid-cols-3 gap-4"
            >

              <input
                className="border p-3 rounded"
                placeholder="Task Name"
                onChange={(e)=>
                  setForm({
                    ...form,
                    task_name:e.target.value
                  })
                }
              />

              <input
                className="border p-3 rounded"
                placeholder="Assigned To"
                onChange={(e)=>
                  setForm({
                    ...form,
                    assigned_to:e.target.value
                  })
                }
              />

              <button
                className="bg-green-600 text-white rounded"
              >
                Add Task
              </button>

            </form>

          </div>

          <div className="bg-white rounded shadow">

            <table>

              <thead>

                <tr>

                  <th>Task</th>
                  <th>Assigned To</th>
                  <th>Status</th>

                </tr>

              </thead>

              <tbody>

                {tasks.map(task=>(

                  <tr key={task.id}>

                    <td>{task.task_name}</td>

                    <td>{task.assigned_to}</td>

                    <td>{task.status}</td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>

  );

}

export default Tasks;