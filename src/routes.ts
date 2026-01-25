import { Request, Response, Router } from "express";
import { UserRoute } from "./user/routes/user.route";

export class FactoryRoute{
    static get route(): Router{
        const router = Router();
        // Routes
        router.use('/users', UserRoute.route);
        
        return router;
    }
}