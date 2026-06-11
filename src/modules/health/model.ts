import { t } from 'elysia'

export const HealthModel = {
    response: t.Object({
        status: t.String()
    })
}
