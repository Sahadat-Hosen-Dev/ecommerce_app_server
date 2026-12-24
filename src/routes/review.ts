import reviewControllers from "@src/api/v1/review";
import authenticate from "@src/middleware/authenticate";
import authorize from "@src/middleware/authorize";
import validate from "@src/middleware/validate";
import reviewValidations from "@src/validations/review";
import sharedValiations from "@src/validations/shared";
import { RequestHandler, Router } from "express";

const router = Router();

router.get(
  "/reviews",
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
    "query"
  ),
  reviewControllers.findAllItems as unknown as any
);

router.patch(
  "/reviews/:id",
  authenticate,
  authorize(["user"]),
  validate(sharedValiations.pathSchema, "params"),
  reviewControllers.updateItem
);

router.delete(
  "/reviews/:id",
  authenticate,
  authorize(["admin", "user"]),
  validate(sharedValiations.pathSchema, "params"),
  reviewControllers.removeItem
);

router.post(
  "/products/:id/reviews",
  authenticate,
  authorize(["user"]),
  validate(sharedValiations.pathSchema, "params"),
  validate(reviewValidations.reviewSchema),
  reviewControllers.createReviewByProductId as RequestHandler
);

router.get(
  "/products/:id/reviews",
  validate(sharedValiations.pathSchema, "params"),
  validate(
    sharedValiations.querySchema.pick({
      page: true,
      limit: true,
      sort_by: true,
      sort_type: true,
    }),
    "query"
  ),
  reviewControllers.findAllReviewsByProductId as unknown as RequestHandler
);

export default router;
