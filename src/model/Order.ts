import { IOrder } from "@src/types/order";
import { Schema, model } from "mongoose";
import { required } from "zod/v4/core/util.cjs";

const orderSchema = new Schema<IOrder>(
  {
    user_id: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    trans_id: {
      type: String,
      required: true,
    },
    shipping_address_id: {
      type: Schema.Types.ObjectId,
      ref: "ShippingAddress",
      required: true,
    },
    products: [
      {
        product_id: Schema.Types.ObjectId,
        name: String,
        variants: [
          {
            variant_id: {
              type: Schema.Types.ObjectId,
              required: true,
              ref: "ProductVariant",
            },
            qty: Number,
          },
        ],
      },
    ],

    pincode: {
      type: String,
      required: true,
    },
    total_item: {
      type: Number,
      required: true,
    },
    subtotal: {
      type: Number,
      required: true,
    },
    discount: {
      type: Number,
      default: null,
    },
    coupon_discount: {
      type: Number,
      default: null,
    },
    total_amount: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "processing", "shipped", "delivered", "cancelled"],
      default: "pending",
    },
  },
  { timestamps: true }
);

const Order = model<IOrder>("Order", orderSchema);

export default Order;
