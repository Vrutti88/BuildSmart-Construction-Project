const db = require("../config/db");

exports.getReport = (req,res)=>{

  const report = {};

  db.query(

    "SELECT COUNT(*) total FROM projects",

    (err,result)=>{

      report.totalProjects =
      result[0].total;

      db.query(

        `
        SELECT COUNT(*) completed
        FROM projects
        WHERE status='Completed'
        `,

        (err,result2)=>{

          report.completedProjects =
          result2[0].completed;

          db.query(

            `
            SELECT COUNT(*) pending
            FROM approvals
            WHERE status='Pending'
            `,

            (err,result3)=>{

              report.pendingApprovals =
              result3[0].pending;

              db.query(

                `
                SELECT SUM(budget)
                totalBudget
                FROM projects
                `,

                (err,result4)=>{

                  report.totalBudget =
                  result4[0].totalBudget || 0;

                  res.json(report);

                }

              );

            }

          );

        }

      );

    }

  );

};