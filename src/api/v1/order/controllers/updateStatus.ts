import orderServices from "@src/lib/order";
import { IPath } from "@src/types/common";
import { IOrderInput } from "@src/types/order";
import { Request, Response, NextFunction } from "express";
const updateStatus = async (
  req: Request<IPath, {}, Pick<IOrderInput, "status">>,
  res: Response,
  next: NextFunction
) => {
  const { id } = req.params;
  const { status } = req.body;

  try {
    const order = await orderServices.updateStatus({ id, status });

    const response = {
      code: 200,
      message: "Order status updated successfully",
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

export default updateStatus;
