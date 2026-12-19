import Coupon from "@src/model/Coupon";
import { IPath, IQuery } from "@src/types/common";
import { ICoupon, ICouponInput } from "@src/types/coupon";
import error from "@src/utils/error";
import { isBefore, parseISO } from "date-fns";

const create = async ({
  coupon_code,
  discount_percentage,
  min_shopping_amount,
  status,
  validity,
}: ICouponInput): Promise<ICoupon> => {
  const existingCouponCode = await Coupon.findOne({ coupon_code });

  if (existingCouponCode) {
    throw error(400, "Bad Request", "Coupon code already created");
  }
  const coupon = new Coupon({
    discount_percentage,
    min_shopping_amount,
    status,
    validity,
    coupon_code,
  });

  await coupon.save();

  return coupon.toObject();
};

const findAllItems = async ({
  limit,
  page,
  sort_by,
  sort_type,
  search,
}: Pick<
  IQuery,
  "page" | "limit" | "sort_by" | "sort_type" | "search"
>): Promise<ICoupon[]> => {
  const sortStr = `${sort_type === "desc" ? "-" : ""}${sort_by}`;

  const filter: Record<string, unknown> = {
    coupon_code: { $regex: search, $options: "i" },
  };

  const coupons = await Coupon.find(filter)
    .sort(sortStr)
    .skip(page * limit - limit)
    .limit(limit)
    .lean();

  return coupons;
};

const count = async (search: string): Promise<number> => {
  const filter: Record<string, unknown> = {
    coupon_code: { $regex: search, $options: "i" },
  };

  return await Coupon.countDocuments(filter);
};

const updateItem = async ({
  id,
  coupon_code,
  discount_percentage,
  min_shopping_amount,
  status,
  validity,
}: ICouponInput & IPath): Promise<ICoupon> => {
  const isExistingCoupon = await Coupon.findOne({ coupon_code });
  if (isExistingCoupon) {
    throw error(400, "Bad Request", "Coupon code already used");
  }
  const coupon = await Coupon.findById({ _id: id });
  if (!coupon) {
    throw error(404, "Not Found", "Coupon not found");
  }

  const payload = {
    coupon_code,
    discount_percentage,
    min_shopping_amount,
    status,
    validity,
  };

  Object.assign(coupon, payload);

  await coupon.save();

  return coupon.toObject();
};

const removeItem = async ({ id }: IPath) => {
  const coupon = await Coupon.findById({ _id: id });

  if (!coupon) {
    throw error(404, "Not Found", "Coupon not found");
  }

  return await Coupon.findOneAndDelete({ _id: id });
};

const varifyCoupon = async ({
  coupon_code,
}: Pick<ICouponInput, "coupon_code">): Promise<ICoupon> => {
  const coupon = await Coupon.findOne({ coupon_code });

  if (!coupon) {
    throw error(400, "Invalid coupon code", "Please provide valid coupon code");
  }

  const varifyValididy = isBefore(
    parseISO(coupon.validity.toString()),
    new Date()
  );

  if (varifyValididy) {
    throw error(400, "Expired", "Coupon validity has expired");
  }

  return coupon.toObject();
};

const couponServices = {
  create,
  findAllItems,
  count,
  updateItem,
  removeItem,
  varifyCoupon,
};

export default couponServices;
