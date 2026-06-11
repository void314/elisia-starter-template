import type { HealthResponse } from './model'

export class HealthService {
    public check(): HealthResponse {
        return {
            status: 'online'
        }
    }
}
