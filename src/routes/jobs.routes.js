
import {Router} from 'express'
import {search,add} from '../controller/jobs.controller.js'
const router=new Router()

router
    .get('/',search)
    .post('/add',add)

export {router}