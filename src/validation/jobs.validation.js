import Joi from "joi";

const addJobsSchema=Joi.object({
    title:Joi.string().min(3).max(20).required().messages({
        'string.min':'Kasb minimum 3 ta belgi bolishi shart',
        'string.max':'Kasb maksimum 20 ta belgi bolsihi shart',
        'any.required':'kasbni kiritilishi shart '
    })
})

const uptadeJobsScheme=Joi.object({
    title:Joi.string().min(3).max(20).required().messages({
        'string.min':'Kasb minimum 3 ta belgi bolishi shart',
        'string.max':'Kasb maksimum 20 ta belgi bolsihi shart',
        'any.required':'kasbni kiritilishi shart '
    })
})

export {
    addJobsSchema,
    uptadeJobsScheme
}