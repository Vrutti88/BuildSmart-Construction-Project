import { useEffect,useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import api from "../services/api";

function Materials(){

  const [materials,setMaterials] = useState([]);

  const [form,setForm] = useState({

    material_name:"",
    quantity:"",
    cost:""

  });

  const getMaterials = async()=>{

    const res =
    await api.get("/materials");

    setMaterials(res.data);

  };

  useEffect(()=>{

    getMaterials();

  },[]);

  const addMaterial = async(e)=>{

    e.preventDefault();

    await api.post(
      "/materials",
      form
    );

    getMaterials();

  };

  return(

    <div className="flex">

      <Sidebar/>

      <div className="ml-64 w-full">

        <Navbar/>

        <div className="p-8">

          <h2 className="text-3xl font-bold mb-5">

            Materials

          </h2>

          <div className="bg-white p-5 rounded shadow mb-6">

            <form
              onSubmit={addMaterial}
              className="grid grid-cols-4 gap-4"
            >

              <input
                className="border p-3 rounded"
                placeholder="Material Name"
                onChange={(e)=>
                  setForm({
                    ...form,
                    material_name:e.target.value
                  })
                }
              />

              <input
                className="border p-3 rounded"
                placeholder="Quantity"
                onChange={(e)=>
                  setForm({
                    ...form,
                    quantity:e.target.value
                  })
                }
              />

              <input
                className="border p-3 rounded"
                placeholder="Cost"
                onChange={(e)=>
                  setForm({
                    ...form,
                    cost:e.target.value
                  })
                }
              />

              <button
                className="bg-orange-600 text-white rounded"
              >
                Add Material
              </button>

            </form>

          </div>

          <div className="bg-white rounded shadow">

            <table>

              <thead>

                <tr>

                  <th>Material</th>
                  <th>Quantity</th>
                  <th>Cost</th>

                </tr>

              </thead>

              <tbody>

                {materials.map(material=>(

                  <tr key={material.id}>

                    <td>
                      {material.material_name}
                    </td>

                    <td>
                      {material.quantity}
                    </td>

                    <td>
                      ₹{material.cost}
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

export default Materials;