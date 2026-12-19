import cartServices from "@src/lib/cart";
import { ICart, ICartInput } from "@src/types/cart";
import { IPath, MutateResponse } from "@src/types/common";
import { Request, Response, NextFunction } from "express";

const updateItemQty = async (
  req: Request<IPath, {}, Pick<ICartInput, "action">>,
  res: Response<MutateResponse<ICart>>,
  next: NextFunction
) => {
  const { action } = req.body;
  const { id } = req.params;

  try {
    const cart = await cartServices.updateItemQty({ action, id });

    const response = {
      code: 200,
      message: "Updated cart item quantity!",
      data: cart,
      links: {
        self: `/api/v1/carts/${cart._id}`,
      },
    };

    res.status(200).json(response);
  } catch (e: unknown) {
    next(e);
  }
};

export default updateItemQty;
