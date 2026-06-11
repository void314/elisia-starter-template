import Elysia from "elysia";

export const healthController = new Elysia().get("/", () => {
    return {
        status: "ok",
    };
});
