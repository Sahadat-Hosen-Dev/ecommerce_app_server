import orderServices from "@src/lib/order";
import { MutateResponse } from "@src/types/common";
import { IOrder, IOrderInput } from "@src/types/order";
import { Request, Response, NextFunction } from "express";

const create = async (
  req: Request<{}, {}, IOrderInput>,
  res: Response<MutateResponse<IOrder>>,
  next: NextFunction
) => {
  const {
    coupon_discount,
    discount,
    pincode,
    products,
    shipping_address_id,
    subtotal,
    total_amount,
    total_item,
    trans_id,
    user_id,
  } = req.body;

  try {
    const order = await orderServices.create({
      coupon_discount,
      discount,
      pincode,
      products,
      shipping_address_id,
      subtotal,
      total_amount,
      total_item,
      trans_id,
      user_id,
    });

    const response = {
      code: 201,
      message: "Order created successfully",
      data: order,
      links: {
        self: `/api/v1/orders/${order._id}`,
      },
    };

    res.status(201).json(response);
  } catch (e: unknown) {
    next(e);
  }
};

export default create;
