import { Request, Response, NextFunction } from "express";
import defaults from "@src/config/defaults";
import cartServices from "@src/lib/cart";
import { IUser } from "@src/types/auth";
import { ICart } from "@src/types/cart";
import { GetResponse, IPath, IQuery } from "@src/types/common";
import error from "@src/utils/error";
import query from "@src/utils/query";

const findAllItemsByUserId = async (
  req: Request<
    IPath,
    {},
    {},
    Pick<IQuery, "page" | "limit" | "sort_type" | "sort_by">
  > & { user: IUser },
  res: Response<GetResponse<ICart[]>>,
  next: NextFunction,
) => {
  const { id } = req.params;
  // Express 5 re-parses req.query on each access, so these arrive as strings
  const page = Number(req.query.page ?? defaults.page);
  const limit = Number(req.query.limit ?? defaults.limit);
  const sort_type = req.query.sort_type ?? defaults.sort_type;
  const sort_by = req.query.sort_by ?? defaults.sort_by;

  try {
    const carts = await cartServices.findAllItemsByUserId({
      id,
      page,
      limit,
      sort_type,
      sort_by,
    });

    const data = query.getTransformedItems({
      items: carts,
      selection: ["_id", "user", "variant", "qty", "createdAt", "updatedAt"],
      links: [
        {
          path: "/api/v1/carts",
          key: "self",
          property: "_id",
        },
        {
          path: "/api/v1/users",
          key: "user",
          property: "user",
        },
      ],
    });

    const totalItems = await cartServices.countByUserId({ id });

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

export default findAllItemsByUserId;
