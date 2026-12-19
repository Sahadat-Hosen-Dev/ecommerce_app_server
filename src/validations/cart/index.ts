import mongoose from "mongoose";
import { z } from "zod";

const cartSchema = z
  .object({
    variant: z.string().refine((val) => mongoose.Types.ObjectId.isValid(val), {
      message: "Invalid Variant MongoDB ObjectId",
    }),
    qty: z.number().int().min(1, { message: "Quantity must be at least 1" }),
    action: z.enum(["increment", "decrement"], {
      message: "Action must be 'increment' or 'decrement'",
    }),
  })
  .strict();

const cartValidations = {
  cartSchema,
};

export default cartValidations;
