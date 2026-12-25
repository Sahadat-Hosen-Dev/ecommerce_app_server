import { Request, Response, NextFunction } from "express";
import userService from "@src/lib/user";
import { IUser } from "@src/types/auth";
import { GetResponse, IPath } from "@src/types/common";
import error from "@src/utils/error";

const findItemById = async (
  req: Request<IPath> & { user: IUser },
  res: Response<GetResponse<IUser> & { code: number; message: string }>,
  next: NextFunction
) => {
  const { id } = req.params;

  try {
    if (req.user.role !== "admin" && String(req.user._id) !== id) {
      throw error(
        403,
        "Forbidden",
        "You are not allowed to view another user's profile"
      );
    }

    const user = await userService.findItemById({ id });

    const response = {
      code: 200,
      message: "Fetch user successfully",
      data: user,
      links: {
        self: `/api/v1/users/${user._id}`,
      },
    };

    res.status(200).json(response);
  } catch (e: unknown) {
    next(e);
  }
};

export default findItemById;
