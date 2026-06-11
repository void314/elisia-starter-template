import app from './app'

const PORT = process.env.PORT || Bun.env.PORT || 3032

app.onStart(() => {
    console.log(`-`.repeat(50))
    console.log(`🦊 [Elysia] is running at ${app.server?.url}`)
    console.log(`🦊 [Swagger] is running at ${app.server?.url}docs`)
    console.log(`-`.repeat(50))
})
    .onStop(() => {
        console.log(`-`.repeat(50))
        console.log(`🦊 [Elysia] is stopped`)
        console.log(`-`.repeat(50))
    })
    .listen(PORT)
