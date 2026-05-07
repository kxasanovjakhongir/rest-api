import { pool } from "../config/db.js"

const search=async(req,res)=>{
    try{
        const result =await pool.query("SELECT * FROM job")

        res.status(200).json({
            success:true,
            count: result.rows.length ,
            data: result.rows  
        })
    }catch(error){
        res.status(500).json({
            success: false,
            error:error.message
        })
    }
}
const add=async(req,res)=>{
    try{
        const newUser=await pool.query("INSERT INTO job(title) VALUES($1) RETURNING *", [req.body.title])

        res.status(201).json(newUser.rows)
    }catch(error){
        res.status(500).json({
            message:error.message
        })
    }
}


export {
    search,
    add
}