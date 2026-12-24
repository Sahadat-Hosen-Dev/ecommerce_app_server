import Order from "@src/model/Order";
import { IPath, IQuery } from "@src/types/common";
import { IOrder, IOrderInput } from "@src/types/order";
import error from "@src/utils/error";

const create = async ({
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
}: IOrderInput): Promise<IOrder> => {
  const order = new Order({
    coupon_discount,
    discount,
    shipping_address_id,
    pincode,
    products,
    subtotal,
    total_amount,
    total_item,
    trans_id,
    user_id,
  });

  await order.save();
  return order.toObject();
};

const findAllItems = async ({
  limit,
  page,
  sort_by,
  sort_type,
  search,
}: Pick<
  IQuery,
  "page" | "limit" | "sort_type" | "sort_by" | "search"
>): Promise<IOrder[]> => {
  const sortStr = `${sort_type === "desc" ? "-" : ""}${sort_by}`;

  const filter: Record<string, unknown> = {
    trans_id: { $regex: search, $options: "i" },
  };

  const order = await Order.find(filter)
    .populate([
      {
        path: "user_id",
        select: "username credential",
      },

      //   { path: "shipping_address_id", select: "street city pincode" },
    ])

    .sort(sortStr)
    .skip(page * limit - limit)
    .limit(limit)
    .lean();

  if (order.length === 0) {
    throw error(404, "Not found", "Order not found");
  }

  return order;
};

const count = async (search: string): Promise<number> => {
  const filter: Record<string, unknown> = {
    trans_id: { $regex: search, $options: "i" },
  };

  return await Order.countDocuments(filter);
};

const findAllItemsByUserId = async ({
  id,
  limit,
  page,
  sort_by,
  sort_type,
  search,
}: IPath &
  Pick<
    IQuery,
    "page" | "limit" | "sort_type" | "sort_by" | "search"
  >): Promise<IOrder[]> => {
  const sortStr = `${sort_type === "desc" ? "-" : ""}${sort_by}`;

  const filter: Record<string, unknown> = {
    user_id: id,
    trans_id: { $regex: search, $options: "i" },
  };

  const orders = await Order.find(filter)
    .sort(sortStr)
    .skip(page * limit - limit)
    .limit(limit)
    .lean();

  if (orders.length === 0) {
    throw error(404, "Not found", "Order not found");
  }

  return orders;
};

const countByUserId = async ({
  id,
  search,
}: IPath & Pick<IQuery, "search">): Promise<number> => {
  const filter: Record<string, unknown> = {
    user_id: id,
    trans_id: { $regex: search, $options: "i" },
  };

  return await Order.countDocuments(filter);
};

const updateStatus = async ({
  status,
  id,
}: IPath & Pick<IOrderInput, "status">) => {
  const order = await Order.findById({ _id: id }).select("-products");

  if (!order) {
    throw error(400, "Bad Request", "Order not found");
  }

  const payload = {
    status,
  };

  Object.assign(order, payload);

  await order.save();

  return order.toObject();
};

const removeItem = async ({ id }: IPath) => {
  const order = await Order.findById({ _id: id });

  if (!order) {
    throw error(404, "Not Found", "Order not found");
  }

  return await Order.findOneAndDelete({ _id: id });
};

const findItemById = async ({ id }: IPath): Promise<IOrder> => {
  const order = await Order.findById({ _id: id })
    .populate([
      {
        path: "products.variants.variant_id",
        select: "-product",
      },
      // {
      //   path: "shipping_address_id",
      // },
    ])
    .lean();

  if (!order) {
    throw error(404, "Not Found", "Order not found");
  }

  return order;
};

const orderServices = {
  create,
  findAllItems,
  count,
  findAllItemsByUserId,
  countByUserId,
  updateStatus,
  removeItem,
  findItemById,
};

export default orderServices;
