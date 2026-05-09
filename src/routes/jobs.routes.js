
import {Router} from 'express'
import {search,add, update} from '../controller/jobs.controller.js'
const router=new Router()

router
    .get('/',search)
    .post('/add',add)
    .put('/:id', update)
    
export {router}