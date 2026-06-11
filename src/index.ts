import app from "./app";
import router from "./router";

app.use(router);

app.onStart(() => {
    console.log(`-`.repeat(50));
    console.log(`🦊 [Elysia] is running at ${app.server?.url}`);
    console.log(`🦊 [Swagger] is running at ${app.server?.url}docs`);
    console.log(`-`.repeat(50));
});

app.onStop(() => {
    console.log(`-`.repeat(50));
    console.log(`🦊 [Elysia] is stopped`);
    console.log(`-`.repeat(50));
});

app.onError(({ code, error, path }) => {
    console.log(`-`.repeat(50));
    console.log(`🦊 [Elysia] is error`, (error as Error).message);
    console.log(`🦊 [Elysia] is error[code]`, code);
    console.log(`🦊 [Elysia] is error[path]`, path);
    console.log(`-`.repeat(50));
});

app.listen(3032);
