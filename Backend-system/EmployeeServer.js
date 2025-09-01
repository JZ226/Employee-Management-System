const express = require('express');
const mysql = require('mysql2');
const core = require('cors')

const app = express();
app.use(core());
app.use(express.json());

const db=mysql.createConnection({
     host:'localhost',
     user:'root',
     password:'',
     database:'employee-system'
});


app.post('/',(req,res)=>{
    const {Name,Role,Department,Status}=req.body;
    db.query('INSERT INTO employees (Name,Role,Department,Status) VALUES(?,?,?,?)',[Name,Role,Department,Status],(err,result)=>{
         if(err){
            res.status(400).json({message:"Data wasn't inserted"})
         }
         res.status(200).json({message:"Data Inserted Successfully!"})
    })
});

app.put('/employees/:id',(req,res)=>{
      const {id} = req.params;
       const {Name,Role,Department,Status}=req.body;
       db.query('UPDATE employees SET Name=?,Role=?,Department=?,Status=? WHERE id=?',
        [Name,Role,Department,Status,id],
        (err,result)=>{
            if(err){
                console.log(err);
               return res.status(500).json({message:"error founded"})
            }
            else if(result.affectedRows===0){
              return  res.status(400).json({ message:"No Data Founded of this user"})
            }
             return  res.status(200).json({message:"Data Updated Successfully!"})
        }
       )
});
app.get('/employees',(req,res)=>{
    db.query('SELECT * FROM employees',(err,result)=>{
        if(err){
            res.status(500).json({message:"Error occur in reading data"})
        }
        res.status(200).json(result)
    })
});



app.get('/employees/:id',(req,res)=>{
       const {id} = req.params;
         db.query('SELECT * FROM employees where id=?',[id],(err,result)=>{
                if(err){
                 return res.status(500).json({message:"Error occur in reading data of this user"})
                }
                else if(result.length===0){
                 return res.status(400).json({message:"No Data Found of this user"})
                }
                return res.status(200).json(result[0])
         })
});
app.delete('/employees/:id',(req,res)=>{
        const {id} = req.params;
        db.query('DELETE FROM employees where id=?',[id],(err,result)=>{
                if(err){
                    console.log(err)
                   return res.status(400).json({message:"Error in Deletion"})
                }
                else if(result.affectedRows===0){
              return  res.status(500).json({ message:"No Data Founded of this user"})
            }
                  return~ res.status(200).json({message:"Deleted Successfully"})
        })
});

app.post('/department', (req,res)=>{
    const {Department} = req.body;
   db.query('INSERT INTO departments (Department) VALUES (?)',[Department],(err,result)=>{
    if(err){
        res.status(500).json({message:"Error occur didn't add department name!"})
    }
    res.status(200).json({message:"Department added successfully!"})
   })
})
app.get('/department',(req,res)=>{
    db.query('SELECT * FROM departments',(err,result)=>{
        if(err){
            res.status(400).json({message:"Error occur in read of department"})
        }
        res.status(200).json(result)
    })
})



app.listen('3000',()=>{
    console.log('server is run at port 3000');
})