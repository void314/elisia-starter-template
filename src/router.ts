import Elysia from "elysia";

import { healthController } from "./modules/health";

const router = new Elysia({
    prefix: "/api",
});

router.group("/health", app => app.use(healthController));

export default router;
