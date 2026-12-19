import cartValidations from "@src/validations/cart";
import { Document, Types } from "mongoose";
import z from "zod";

type Variant = {
  variant_id: Types.ObjectId;
  qty: number;
};

type Products = {
  product: Types.ObjectId;
  variants: Variant[];
};

export interface ICart extends Document {
  _id: Types.ObjectId;
  user: Types.ObjectId;
  variant: Types.ObjectId;
  qty: number;
  createdAt: string;
  updatedAt: string;
}

export type ICartInput = z.infer<typeof cartValidations.cartSchema>;
