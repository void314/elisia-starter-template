import Elysia from 'elysia'

import { HealthModel } from './model'
import { HealthService } from './service'

const healthService = new HealthService()

export const healthController = new Elysia({ prefix: '/health', detail: { tags: ['Health'] } }).get(
    '/',
    () => healthService.check(),
    {
        response: HealthModel.response,
        detail: {
            summary: 'Health Check API',
            description: 'Check the health of the application'
        }
    }
)
