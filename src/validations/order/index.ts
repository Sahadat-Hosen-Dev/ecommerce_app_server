import mongoose from "mongoose";
import { z } from "zod";

const variantSchema = z.object({
  variant_id: z.string().refine((val) => mongoose.Types.ObjectId.isValid(val), {
    message: "Invalid Variant MongoDB ObjectId",
  }),
  qty: z.number().int().min(1, { message: "Quantity must be at least 1" }),
});

const productSchema = z.object({
  product_id: z.string().refine((val) => mongoose.Types.ObjectId.isValid(val), {
    message: "Invalid Product MongoDB ObjectId",
  }),
  name: z.string().min(1, { message: "Product name is required" }),
  variants: z
    .array(variantSchema)
    .nonempty({ message: "At least one variant_id required" }),
});

const orderSchema = z
  .object({
    user_id: z.string().refine((val) => mongoose.Types.ObjectId.isValid(val), {
      message: "Invalid User MongoDB ObjectId",
    }),
    trans_id: z.string().min(1),
    shipping_address_id: z
      .string()
      .refine((val) => mongoose.Types.ObjectId.isValid(val), {
        message: "Invalid Shipping_address MongoDB ObjectId",
      }),
    products: z
      .array(productSchema)
      .nonempty({ message: "At least one product required" }),
    pincode: z.string().min(4).max(10),
    total_item: z.number().int().min(1),
    subtotal: z.number().min(0),
    discount: z.number().min(0),
    coupon_discount: z.number().min(0),
    total_amount: z.number().min(0),
    status: z.string().optional(),
  })
  .strict();

const orderValidations = {
  orderSchema,
};

export default orderValidations;
