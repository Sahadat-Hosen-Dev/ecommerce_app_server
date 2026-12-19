import cartServices from "@src/lib/cart";
import { IUser } from "@src/types/auth";
import { ICart, ICartInput } from "@src/types/cart";
import { MutateResponse } from "@src/types/common";
import { Request, Response, NextFunction } from "express";

const create = async (
  req: Request<{}, {}, Pick<ICartInput, "variant" | "qty">> & { user: IUser },
  res: Response<MutateResponse<ICart>>,
  next: NextFunction
) => {
  const { qty, variant } = req.body;
  const user_id = req.user._id;

  try {
    const cart = await cartServices.create({ qty, variant, user_id });

    const response = {
      code: 201,
      message: "Add to cart!",
      data: cart,
      links: {
        self: `/api/v1/carts/${cart._id}`,
      },
    };

    res.status(201).json(response);
  } catch (e: unknown) {
    next(e);
  }
};

export default create;
