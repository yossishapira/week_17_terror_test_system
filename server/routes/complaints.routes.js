import express from "express";

import { getEventsController } from "../controllers/controller"; 

const router = express.Router();

router.get('/',getEventsController);

export default router;

