export class HealthService {
    public check(): { status: string } {
        return {
            status: 'ok'
        }
    }
}
