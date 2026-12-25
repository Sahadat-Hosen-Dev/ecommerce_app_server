import Cart from "@src/model/Cart";
import { ICart, ICartInput } from "@src/types/cart";
import { IPath, IQuery } from "@src/types/common";
import error from "@src/utils/error";
import { Types } from "mongoose";

const create = async ({
  qty = 1,
  variant,
  user_id,
}: Pick<ICartInput, "variant" | "qty"> & {
  user_id: Types.ObjectId;
}): Promise<ICart> => {
  let cart = await Cart.findOne({ user: user_id, variant });

  if (!cart) {
    cart = new Cart({
      user: user_id,
      variant,
      qty,
    });
  } else {
    throw error(404, "Bad request", "Already added to cart");
    // cart.qty += qty;
  }

  await cart.save();
  return cart.toObject();
};

const updateItemQty = async ({
  action,
  id,
}: IPath & Pick<ICartInput, "action">) => {
  const cart = await Cart.findById(id);

  if (!cart) {
    throw error(404, "Not Found", "Cart item not found");
  }

  if (action === "increment") {
    cart.qty += 1;
  } else if (action === "decrement") {
    if (cart.qty <= 1) {
      throw error(400, "Not updated", "Qty at least one");
    }
    cart.qty -= 1;
  }

  await cart.save();

  return cart.toObject();
};

const removeItem = async ({ id }: IPath) => {
  const cart = await Cart.findById({ _id: id });
  if (!cart) {
    throw error(404, "Not Found", "Cart item not found");
  }

  return await Cart.findByIdAndDelete({ _id: id });
};

const findAllItemsByUserId = async ({
  id,
  limit,
  page,
  sort_by,
  sort_type,
}: IPath &
  Pick<IQuery, "page" | "limit" | "sort_by" | "sort_type">): Promise<
  ICart[]
> => {
  const sortStr = `${sort_type === "desc" ? "-" : ""}${sort_by}`;

  const carts = await Cart.find({ user: id })
    .sort(sortStr)
    .skip(page * limit - limit)
    .limit(limit)
    .lean();

  if (carts.length === 0) {
    throw error(404, "Not Found", "Cart item not found");
  }

  return carts;
};

const countByUserId = async ({ id }: IPath): Promise<number> => {
  return await Cart.countDocuments({ user: id });
};

const cartServices = {
  create,
  findAllItemsByUserId,
  countByUserId,
  updateItemQty,
  removeItem,
};

export default cartServices;
