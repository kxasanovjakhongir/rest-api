
import {Router} from 'express'
import {search,add, update} from '../controller/jobs.controller.js'
import {validate} from '../middleware/valitade.middleware.js'
import {addJobsSchema,uptadeJobsScheme} from '../validation/jobs.validation.js'
const router=new Router()

router
    .get('/',search)
    .post('/add',validate(addJobsSchema),add)
    .put('/:id',validate(uptadeJobsScheme), update)

export {router}
