import userControllers from "@src/api/v1/user";
import authenticate from "@src/middleware/authenticate";
import authorize from "@src/middleware/authorize";
import validate from "@src/middleware/validate";
import userValidations from "@src/validations/user";
import { RequestHandler, Router } from "express";

const router = Router();

router.get(
  "/users",
  authenticate,
  authorize(["admin"]),
  validate(userValidations.getUsersQuerySchema, "query"),
  userControllers.findAllItems as unknown as RequestHandler
);

export default router;
