import { ICart } from "@src/types/cart";
import { timeStamp } from "console";
import { Schema, model } from "mongoose";

const cartSchema = new Schema<ICart>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    variant: {
      type: Schema.Types.ObjectId,
      ref: "ProductVariant",
      required: true,
    },
    qty: {
      type: Number,
      default: 1,
    },
  },
  { timestamps: true }
);

const Cart = model<ICart>("Cart", cartSchema);

export default Cart;
