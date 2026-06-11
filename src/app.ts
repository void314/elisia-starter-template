import { opentelemetry } from '@elysia/opentelemetry'

import cors from '@elysiajs/cors'
import serverTiming from '@elysiajs/server-timing'
import staticPlugin from '@elysiajs/static'
import { swagger } from '@elysiajs/swagger'

import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-proto'
import { BatchSpanProcessor } from '@opentelemetry/sdk-trace-node'

import Elysia from 'elysia'

import { globalErrorHandler } from './plugins/error-handler'
import router from './router'

const app = new Elysia()
    // * Global Error Handler
    .use(globalErrorHandler)
    // * Swagger Documentation
    .use(
        swagger({
            swaggerOptions: {
                deepLinking: true,
                filter: true,
                docExpansion: 'list'
            },
            autoDarkMode: true,
            documentation: {
                info: {
                    title: 'Elysia API',
                    version: '1.0.0',
                    description: 'Elysia API Documentation'
                }
            },
            path: '/docs',
            specPath: '/swagger.json'
        })
    )
    // * Load static files
    .use(
        staticPlugin({
            assets: 'public',
            prefix: '/'
        })
    )
    // * CORS [https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS]
    .use(
        cors({
            aot: true,
            origin: true, // Use true to reflect origin when credentials: true
            allowedHeaders: ['*'],
            methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
            credentials: true,
            maxAge: 86400
        })
    )
    // * Server Timing [https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Server-Timing]
    .use(serverTiming())
    // * OpenTelemetry [https://opentelemetry.io/]
    .use(
        opentelemetry({
            spanProcessors: [new BatchSpanProcessor(new OTLPTraceExporter())]
        })
    )
    // * Mount Router
    .use(router)

export type App = typeof app
export default app
