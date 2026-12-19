import orderServices from "@src/lib/order";
import { GetResponse, IPath } from "@src/types/common";
import { IOrder } from "@src/types/order";

import { Request, Response, NextFunction } from "express";

const findItemById = async (
  req: Request<IPath>,
  res: Response<GetResponse<IOrder>>,
  next: NextFunction
) => {
  const { id } = req.params;
  console.log(id);
  try {
    const order = await orderServices.findItemById({ id });

    const response = {
      code: 200,
      message: "Order response successfully",
      data: order,
      links: {
        self: `/api/v1/orders/${order._id}`,
      },
    };

    res.status(200).json(response);
  } catch (e: unknown) {
    next(e);
  }
};

export default findItemById;
