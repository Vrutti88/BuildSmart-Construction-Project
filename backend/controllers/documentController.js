const db = require("../config/db");

// GET ALL DOCUMENTS

exports.getDocuments = (req,res)=>{

  db.query(

    "SELECT * FROM documents",

    (err,result)=>{

      if(err){

        return res.status(500).json(err);

      }

      res.json(result);

    }

  );

};

// UPLOAD DOCUMENT

exports.uploadDocument = (req,res)=>{

  const file_name =
    req.file.filename;

  const uploaded_by =
    req.user.id;

  const sql =

  `
  INSERT INTO documents
  (
    file_name,
    uploaded_by
  )
  VALUES(?,?)
  `;

  db.query(

    sql,

    [
      file_name,
      uploaded_by
    ],

    (err,result)=>{

      if(err){

        return res.status(500).json(err);

      }

      res.json({

        message:
        "Document Uploaded",

        file:file_name

      });

    }

  );

};

// DELETE DOCUMENT

exports.deleteDocument=(req,res)=>{

  const {id}=req.params;

  db.query(

    "DELETE FROM documents WHERE id=?",

    [id],

    (err,result)=>{

      if(err){

        return res.status(500).json(err);

      }

      res.json({

        message:
        "Document Deleted"

      });

    }

  );

};