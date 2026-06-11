import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import api from "../services/api";

function Projects() {

  const [projects,setProjects] = useState([]);

  const [form,setForm] = useState({
    project_name:"",
    location:"",
    budget:""
  });

  const getProjects = async()=>{

    try{

      const res = await api.get("/projects");

      setProjects(res.data);

    }
    catch(error){

      console.log(error);

    }

  };

  useEffect(()=>{
    getProjects();
  },[]);

  const handleSubmit = async(e)=>{

    e.preventDefault();

    try{

      await api.post(
        "/projects",
        form
      );

      setForm({
        project_name:"",
        location:"",
        budget:""
      });

      getProjects();

    }
    catch(error){

      console.log(error);

    }

  };

  return(

    <div className="flex">

      <Sidebar />

      <div className="ml-64 w-full">

        <Navbar />

        <div className="p-8">

          <h2 className="text-3xl font-bold mb-5">
            Projects
          </h2>

          <div className="bg-white p-5 rounded shadow mb-6">

            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-3 gap-4"
            >

              <input
                className="border p-3 rounded"
                placeholder="Project Name"
                value={form.project_name}
                onChange={(e)=>
                  setForm({
                    ...form,
                    project_name:e.target.value
                  })
                }
              />

              <input
                className="border p-3 rounded"
                placeholder="Location"
                value={form.location}
                onChange={(e)=>
                  setForm({
                    ...form,
                    location:e.target.value
                  })
                }
              />

              <input
                className="border p-3 rounded"
                placeholder="Budget"
                value={form.budget}
                onChange={(e)=>
                  setForm({
                    ...form,
                    budget:e.target.value
                  })
                }
              />

              <button
                className="bg-blue-600 text-white p-3 rounded"
              >
                Add Project
              </button>

            </form>

          </div>

          <div className="bg-white rounded shadow">

            <table>

              <thead>

                <tr>

                  <th>Project</th>
                  <th>Location</th>
                  <th>Budget</th>

                </tr>

              </thead>

              <tbody>

                {projects.map((project)=>(
                  <tr key={project.id}>

                    <td>{project.project_name}</td>

                    <td>{project.location}</td>

                    <td>
                      ₹{project.budget}
                    </td>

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

export default Projects;