import orderValidations from "@src/validations/order";
import { Document, Types } from "mongoose";
import z from "zod";

export interface IOrderVariant {
  variant_id: Types.ObjectId;
  qty: number;
}

export interface IOrderProduct {
  product_id: Types.ObjectId;
  name: string;
  variants: IOrderVariant[];
}

export interface IOrder extends Document {
  _id: Types.ObjectId;
  user_id: Types.ObjectId;
  trans_id: string;
  shipping_address_id: Types.ObjectId;
  products: IOrderProduct[];
  pincode: string;
  total_item: number;
  subtotal: number;
  discount: number;
  status: string;
  coupon_discount?: number;
  total_amount: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export type IOrderInput = z.infer<typeof orderValidations.orderSchema>;
