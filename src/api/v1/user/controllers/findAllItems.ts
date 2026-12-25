import { Request, Response, NextFunction } from "express";
import defaults from "@src/config/defaults";
import userService from "@src/lib/user";
import { GetResponse } from "@src/types/common";
import { UserQuery } from "@src/types/user";
import query from "@src/utils/query";

const findAllItems = async (
  req: Request<{}, {}, {}, UserQuery>,
  res: Response<GetResponse & { code: number; message: string }>,
  next: NextFunction,
) => {
  // Express 5 re-parses req.query on each access, so these arrive as strings
  const page = Number(req.query.page ?? defaults.page);
  const limit = Number(req.query.limit ?? defaults.limit);
  const sort_type = req.query.sort_type ?? defaults.sort_type;
  const sort_by = req.query.sort_by ?? defaults.sort_by;
  const search = req.query.search ?? defaults.search;

  try {
    const users = await userService.findAllItems({
      page,
      limit,
      sort_type,
      sort_by,
      search,
    });

    const data = query.getTransformedItems({
      items: users as object[],
      selection: ["_id", "username", "credential", "role", "profile"],
      links: [
        {
          path: "/api/v1/users",
          key: "self",
          property: "_id",
        },
      ],
    });

    // const data = users.map((user) => ({
    //   id: user._id,
    //   username: user.username,
    //   email: user.credential,
    //   role: user.role,
    //   profile: user.profile
    //     ? {
    //         full_name: user.profile.fullName,
    //         phone: user.profile.phone,
    //         address: user.profile.address,
    //         avatar: user.profile.avatar,
    //       }
    //     : null,
    //   link: {
    //     self: `/api/v1/users/${user._id}`,
    //   },
    //   createdAt: user.createdAt,
    //   updatedAt: user.updatedAt,
    // }));

    const totalItems = await userService.count({ search });

    const pagination = query.getPagination({ totalItems, limit, page });

    const links = query.getHATEOASForAllItems({
      url: req.url,
      path: req.path,
      query: req.query,
      hasNext: !!pagination.next,
      hasPrev: !!pagination.prev,
      page,
    });

    res.status(200).json({
      code: 200,
      message: "User fetched successfully",
      data,
      pagination,
      links,
    });
  } catch (e: unknown) {
    next(e);
  }
};

export default findAllItems;
