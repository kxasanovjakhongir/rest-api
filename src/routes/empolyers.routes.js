
import {Router} from 'express'
import {searchEmpolyer,addEmployer, updateEmployer} from '../controller/employers.controller.js'

import {validate} from '../middleware/valitade.middleware.js'

import {addEmployerSchema,uptadeEmployerSchema} from '../validation/empolyers.validation.js'

const router=new Router()

router
    .get('/',searchEmpolyer)
    .post('/add',validate(addEmployerSchema),addEmployer)
    .put('/:id',validate(uptadeEmployerSchema), updateEmployer)

export {
    router
}
