import couponServices from "@src/lib/coupon";
import { GetResponse } from "@src/types/common";
import { ICoupon, ICouponInput } from "@src/types/coupon";
import { Request, Response, NextFunction } from "express";
const varifyCoupon = async (
  req: Request<{}, {}, Pick<ICouponInput, "coupon_code">>,
  res: Response<
    GetResponse<
      Pick<ICoupon, "discount_percentage" | "createdAt" | "updatedAt">
    >
  >,
  next: NextFunction
) => {
  const { coupon_code } = req.body;

  try {
    const varifyCoupon = await couponServices.varifyCoupon({ coupon_code });

    const response = {
      code: 200,
      message: "Coupon varify successfully",
      data: {
        _id: varifyCoupon._id,
        discount_percentage: varifyCoupon.discount_percentage,
        createdAt: varifyCoupon.createdAt,
        updatedAt: varifyCoupon.updatedAt,
      },
      links: {
        self: `/api/v1/coupons/varify`,
      },
    };

    res.status(200).json(response);
  } catch (e: unknown) {
    next(e);
  }
};

export default varifyCoupon;
