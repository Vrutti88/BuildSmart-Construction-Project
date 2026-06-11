const db = require("../config/db");

// GET MATERIALS

exports.getMaterials=(req,res)=>{

  db.query(

    "SELECT * FROM materials",

    (err,result)=>{

      if(err){

        return res.status(500).json(err);

      }

      res.json(result);

    }

  );

};

// CREATE MATERIAL

exports.createMaterial=(req,res)=>{

  const {
    material_name,
    quantity,
    cost
  } = req.body;

  const sql=

  `
  INSERT INTO materials
  (
    material_name,
    quantity,
    cost
  )
  VALUES(?,?,?)
  `;

  db.query(

    sql,

    [
      material_name,
      quantity,
      cost
    ],

    (err,result)=>{

      if(err){

        return res.status(500).json(err);

      }

      res.json({
        message:"Material Added"
      });

    }

  );

};

// DELETE MATERIAL

exports.deleteMaterial=(req,res)=>{

  const {id}=req.params;

  db.query(

    "DELETE FROM materials WHERE id=?",

    [id],

    (err,result)=>{

      if(err){

        return res.status(500).json(err);

      }

      res.json({
        message:"Material Deleted"
      });

    }

  );

};