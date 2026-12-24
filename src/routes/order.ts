import orderControllers from "@src/api/v1/order";
import authenticate from "@src/middleware/authenticate";
import authorize from "@src/middleware/authorize";
import validate from "@src/middleware/validate";
import orderValidations from "@src/validations/order";
import sharedValiations from "@src/validations/shared";
import { Router } from "express";

const router = Router();

router.post(
  "/orders",
  authenticate,
  authorize(["user"]),
  validate(orderValidations.orderSchema),
  orderControllers.create,
);

router.get(
  "/orders",
  authenticate,
  authorize(["admin"]),
  validate(
    sharedValiations.querySchema.pick({
      page: true,
      limit: true,
      sort_by: true,
      sort_type: true,
      search: true,
    }),

    "query",
  ),
  orderControllers.findAllItems as unknown as any,
);

router.patch(
  "/orders/:id/status",
  authenticate,
  authorize(["admin"]),
  validate(sharedValiations.pathSchema, "params"),
  validate(orderValidations.orderSchema.pick({ status: true })),
  orderControllers.updateStatus,
);

router.delete(
  "/orders/:id",
  authenticate,
  authorize(["admin"]),
  validate(sharedValiations.pathSchema, "params"),
  orderControllers.removeItem,
);

router.get(
  "/orders/:id",
  authenticate,
  authorize(),
  validate(sharedValiations.pathSchema, "params"),
  orderControllers.findItemById,
);

router.get(
  "/users/:id/orders",
  authenticate,
  authorize(["admin", "user"]),
  validate(sharedValiations.pathSchema, "params"),
  validate(
    sharedValiations.querySchema.pick({
      page: true,
      limit: true,
      sort_by: true,
      sort_type: true,
      search: true,
    }),
    "query",
  ),
  orderControllers.findAllItemsByUserId as unknown as any,
);

export default router;
