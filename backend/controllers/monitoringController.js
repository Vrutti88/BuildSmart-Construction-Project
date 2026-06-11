exports.getMonitoring =
(req,res)=>{

  res.json({

    cpu:35,

    memory:60,

    disk:45,

    status:"Healthy"

  });

};