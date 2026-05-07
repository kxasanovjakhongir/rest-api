import e from 'express'
import {pool} from '../config/db.js'

const searchEmpolyer=async(req,res)=>{
    try{
        const employer=await pool.query("SELECT * FROM employer")

        res.status(200).json({
            success:true,
            count:employer.rows.length,
            data:employer.rows
        })
    }catch(error){
        res.status(500).json({
            success:false,
            error:error.message
        })
    }
}
const addEmployer=async(req,res)=>{
    try{
        const {name,degree,salary,job_id} =req.body

        if(!name || !degree || !salary || !job_id){
            return res.status(400).json({
                success: false,
                message:"Barcha malumotlarni toliq kiriting"
            })
        }

        const newUser= await pool.query("INSERT INTO employer(name,degree,salary,job_id) VALUES($1,$2,$3,$4) RETURNING * ",[name,degree,salary,job_id])

        res.status(201).json({
            success:true,
            message:"Employer qoshildi",
            data:newUser.rows[0]
        })


    }catch(err){
        res.status(500).json({
            success:false,
            message: err.message
        })
    }
}



export {
    searchEmpolyer,
    addEmployer
}