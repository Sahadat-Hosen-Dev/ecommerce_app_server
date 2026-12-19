import cartControllers from "@src/api/v1/cart";
import authenticate from "@src/middleware/authenticate";
import authorize from "@src/middleware/authorize";
import validate from "@src/middleware/validate";
import cartValidations from "@src/validations/cart";
import sharedValiations from "@src/validations/shared";
import { Router } from "express";

const router = Router();

router.post(
  "/carts",
  authenticate,
  authorize(["admin"]),
  validate(cartValidations.cartSchema),
  cartControllers.create as unknown as any
);

router.patch(
  "/carts/:id",
  authenticate,
  authorize(["admin"]),
  validate(sharedValiations.pathSchema, "params"),
  validate(cartValidations.cartSchema.pick({ action: true })),
  cartControllers.updateItemQty
);

router.delete(
  "/carts/:id",
  authenticate,
  authorize(["admin"]),
  validate(sharedValiations.pathSchema, "params"),
  cartControllers.removeItem
);
export default router;
