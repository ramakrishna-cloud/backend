const express= require('express');
const router= express.Router();
const db= require('../db');
router.post("/",(req,res) =>{
    const {name,age,gender,phone,problem,} = req.body;
    const sql=`INSERT into patients (name,age,gender,phone,problem) values (?,?,?,?,?)`;
    db.query(sql,[name,age,gender,phone,problem],((err,results)=>{
        if(err)
            return res.status(500).json(err);
        res.json({message:'patient added sucessfully',patientId:results.insertId});
    }))
})
module.exports= router;