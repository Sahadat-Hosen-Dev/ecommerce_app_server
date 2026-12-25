import { Request, Response, NextFunction } from "express";
import userService from "@src/lib/user";
import { IUser } from "@src/types/auth";
import { IPath, MutateResponse } from "@src/types/common";
import { UpdateProfileInput } from "@src/types/user";
import error from "@src/utils/error";

const updateProfileByUserId = async (
  req: Request<IPath, {}, UpdateProfileInput> & { user: IUser },
  res: Response<MutateResponse<IUser>>,
  next: NextFunction,
) => {
  const { id } = req.params;
  const { fullName, phone, address } = req.body;

  try {
    const user = await userService.updateProfileByUserId({
      id,
      fullName,
      phone,
      address,
    });

    const response = {
      code: 200,
      message: "User updated successfully",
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

export default updateProfileByUserId;
