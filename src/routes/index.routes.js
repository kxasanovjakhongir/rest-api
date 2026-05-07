import { Router } from "express";
import {router as employersRouter} from './empolyers.routes.js'
import {router as jobsRouter} from './jobs.routes.js'

const router=new Router()

router.use('/jobs',jobsRouter)
router.use('/employer',employersRouter)

export { router }