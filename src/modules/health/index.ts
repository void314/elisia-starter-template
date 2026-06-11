import Elysia from 'elysia'

import { HealthModel } from './model'
import { HealthService } from './service'

const healthService = new HealthService()

export const healthController = new Elysia({ prefix: '/health' })
    .model('HealthModel', HealthModel.response)
    .get('/', () => healthService.check(), {
        response: 'HealthModel',
        detail: {
            summary: 'Health Check API',
            tags: ['Health']
        }
    })
