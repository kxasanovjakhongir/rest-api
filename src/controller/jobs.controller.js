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
const update=async(req, res)=>{
    try {
        const id = +req.params.id
        const {title} = req.body

        if (!title) {
            return res.status(400).json({
                message:'Title is not filled'
            })
        }

        const updatedJob = await pool.query('UPDATE job SET title = $1 WHERE id = $2 RETURNING *', [title, id])

        if (updatedJob.rows.length === 0) {
            return res.status(404).json({
                success:false,
                message:`Not found job with id :${id}`
            })
        }

        return res.status(200).json({
            success:true,
            message:updatedJob.rows[0]
        })
    } catch (err) {
        return res.status(500).json({
            message:err.message
        })
    }
}

export {
    search,
    add,
    update
}