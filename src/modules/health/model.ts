import * as v from 'valibot'

export const HealthModel = {
    response: v.object({
        status: v.union([v.literal('online'), v.literal('error')])
    })
}

export type HealthResponse = v.InferOutput<typeof HealthModel.response>
