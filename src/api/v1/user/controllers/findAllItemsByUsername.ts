import { Request, Response, NextFunction } from "express";
import userService from "@src/lib/user";
import { GetResponse } from "@src/types/common";

const findAllItemsByUsername = async (
  req: Request,
  res: Response<GetResponse & { code: number; message: string }>,
  next: NextFunction,
) => {
  try {
    const users = await userService.findAllItemsByUsername();

    res.status(200).json({
      code: 200,
      message: "User names fetched successfully",
      data: users,
    });
  } catch (e: unknown) {
    next(e);
  }
};

export default findAllItemsByUsername;
