import User from "@src/model/User";
import { IUser } from "@src/types/auth";
import { UserQuery } from "@src/types/user";
import error from "@src/utils/error";
import { SortOrder } from "mongoose";
const findUserByEmail = async (credential: string): Promise<IUser | null> => {
  const user = await User.findOne({ credential, isVerified: true });
  return user ? user : null;
};

const userExist = async (credential: string): Promise<boolean> => {
  const user: IUser | null = await findUserByEmail(credential);
  return user ? true : false;
};

const unverifiedAttempts = async (credential: string): Promise<IUser[]> => {
  const unverifiedAttempts = await User.find({ credential, isVerified: false });
  return unverifiedAttempts;
};

const createUser = async ({
  username,
  credential,
  password,
  hashedOtp,
}: {
  username: string;
  credential: string;
  password: string;
  hashedOtp: string;
}): Promise<IUser> => {
  if (!username || !credential || !password || !hashedOtp) {
    throw error(400, "Invalid parameters", "Please provide valid inputs");
  }

  const user = new User({ username, credential, password, otp: hashedOtp });

  await user.save();

  return user;
};

const findAllUser = async ({
  credential,
  isVerified = true,
  sortValue,
}: {
  credential: string;
  isVerified: boolean;
  sortValue: SortOrder;
}): Promise<IUser[]> => {
  const user: IUser[] = await User.find({ credential, isVerified }).sort({
    createdAt: sortValue,
  });
  return user;
};

const findAllItems = async ({
  page,
  limit,
  sort_type,
  sort_by,
  search,
}: UserQuery): Promise<IUser[]> => {
  const sortStr = `${sort_type === "desc" ? "-" : ""}${sort_by}`;
  const filter = {
    isVerified: true,
    username: { $regex: search, $options: "i" },
  };

  return await User.find(filter)
    .select("username credential role createdAt updatedAt")
    .populate("profile")
    .sort(sortStr)
    .skip(page * limit - limit)
    .limit(limit)
    .lean<IUser[]>();
};

const count = ({ search = "" }) => {
  const filter = {
    isVerified: true,
    username: { $regex: search, $options: "i" },
  };

  return User.countDocuments(filter);
};

const userService = {
  findAllItems,
  count,
  findUserByEmail,
  userExist,
  unverifiedAttempts,
  createUser,
  findAllUser,
};

export default userService;
