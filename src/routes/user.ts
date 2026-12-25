import userControllers from "@src/api/v1/user";
import authenticate from "@src/middleware/authenticate";
import authorize from "@src/middleware/authorize";
import validate from "@src/middleware/validate";
import sharedValiations from "@src/validations/shared";
import userValidations from "@src/validations/user";
import { RequestHandler, Router } from "express";

const router = Router();

router.get(
  "/users",
  authenticate,
  authorize(["admin"]),
  validate(userValidations.getUsersQuerySchema, "query"),
  userControllers.findAllItems as unknown as RequestHandler,
);

router.get(
  "/users/username",
  authenticate,
  authorize(["admin"]),
  userControllers.findAllItemsByUsername,
);

router.patch(
  "/users/:id/profile",
  authenticate,
  authorize(["admin", "user"]),
  validate(sharedValiations.pathSchema, "params"),
  validate(userValidations.updateProfileSchema),
  userControllers.updateProfileByUserId as unknown as RequestHandler,
);

router.get(
  "/users/:id/profile",
  authenticate,
  authorize(["admin", "user"]),
  validate(sharedValiations.pathSchema, "params"),
  userControllers.findItemById as unknown as RequestHandler,
);

router.delete(
  "/users/:id",
  authenticate,
  authorize(["admin"]),
  validate(sharedValiations.pathSchema, "params"),
  userControllers.removeItem as unknown as RequestHandler,
);

export default router;
