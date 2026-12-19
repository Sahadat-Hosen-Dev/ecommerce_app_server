import { GetResponse, IQuery } from "@src/types/common";
import { Request, Response, NextFunction } from "express";

import defaults from "@src/config/defaults";

import query from "@src/utils/query";
import { IOrder } from "@src/types/order";
import orderServices from "@src/lib/order";

const findAllItems = async (
  req: Request<
    {},
    {},
    {},
    Pick<IQuery, "page" | "limit" | "sort_type" | "sort_by" | "search">
  >,
  res: Response<GetResponse<IOrder[]>>,
  next: NextFunction
) => {
  const page = req.query.page ?? defaults.page;
  const limit = req.query.limit ?? defaults.limit;
  const sort_type = req.query.sort_type ?? defaults.sort_type;
  const sort_by = req.query.sort_by ?? defaults.sort_by;
  const search = req.query.search ?? defaults.search;

  try {
    const order = await orderServices.findAllItems({
      limit,
      page,
      sort_by,
      sort_type,
      search,
    });

    const data = query.getTransformedItems({
      items: order,
      selection: [
        "_id",
        "user_id",
        "trans_id",
        "shipping_address_id",
        "pincode",
        "total_item",
        "subtotal",
        "discount",
        "coupon_discount",
        "total_amount",
        "status",
        "createdAt",
        "updatedAt",
      ],
      links: [
        {
          path: "/api/v1/orders",
          key: "self",
          property: "_id",
        },
      ],
    });

    const totalItems = await orderServices.count(search);
    const pagination = query.getPagination({ totalItems, limit, page });

    const links = query.getHATEOASForAllItems({
      url: req.url,
      path: req.path,
      query: req.query,
      hasNext: !!pagination.next,
      hasPrev: !!pagination.prev,
      page,
    });

    const response = {
      data,
      pagination,
      links,
    };

    res.status(200).json(response);
  } catch (e: unknown) {
    next(e);
  }
};

export default findAllItems;
