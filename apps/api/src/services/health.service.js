export function getHealthStatus() {
    return {
        status: 'ok',
        message: 'API is running',
        timestamp: new Date().toISOString(),
    };
}