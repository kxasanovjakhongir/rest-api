
import e, {Router} from 'express'
import {searchEmpolyer,addEmployer, updateEmployer} from '../controller/employers.controller.js'
const router=new Router()

router
    .get('/',searchEmpolyer)
    .post('/add',addEmployer)
    .put('/:id', updateEmployer)

export {
    router
}