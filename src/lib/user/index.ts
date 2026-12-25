import Cart from "@src/model/Cart";
import Profile from "@src/model/Profile";
import User from "@src/model/User";
import { IUser } from "@src/types/auth";
import { IPath } from "@src/types/common";
import { UpdateProfileInput, UserQuery } from "@src/types/user";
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

const findAllItemsByUsername = async (): Promise<IUser[]> => {
  const users = await User.find({ isVerified: true })
    .select("username createdAt updatedAt")
    .sort("username")
    .lean<IUser[]>();

  if (users.length === 0) {
    throw error(404, "Not Found", "Users not found");
  }

  return users;
};

const updateProfileByUserId = async ({
  id,
  fullName,
  phone,
  address,
}: IPath & UpdateProfileInput): Promise<IUser> => {
  const user = await User.findById(id)
    .select("username credential role createdAt updatedAt")
    .populate("profile");

  if (!user) {
    throw error(404, "Not Found", "User not found");
  }

  let profile = await Profile.findOne({ user_id: id });

  if (!profile) {
    if (!fullName) {
      throw error(400, "Bad Request", "fullName is required");
    }
    profile = new Profile({ user_id: id, fullName });
  }

  // fields left out of the request are undefined and must stay as they are
  const payload = Object.fromEntries(
    Object.entries({ fullName, phone, address }).filter(
      ([, value]) => value !== undefined
    )
  );

  Object.assign(profile, payload);

  await profile.save();

  return { ...user.toObject(), profile: profile.toObject() } as unknown as IUser;
};

const findItemById = async ({ id }: IPath): Promise<IUser> => {
  const user = await User.findById(id)
    .select("username credential role createdAt updatedAt")
    .populate("profile")
    .lean<IUser>();

  if (!user) {
    throw error(404, "Not Found", "User not found");
  }

  // the populated virtual is absent or null when there is no profile yet
  return { ...user, profile: user.profile ?? null } as IUser;
};

const removeItem = async ({ id }: IPath) => {
  const user = await User.findById(id);

  if (!user) {
    throw error(404, "Not Found", "User not found");
  }

  // orders and reviews are kept as history
  await Profile.deleteMany({ user_id: id });
  await Cart.deleteMany({ user: id });

  return await User.findByIdAndDelete(id);
};

const userService = {
  removeItem,
  findItemById,
  updateProfileByUserId,
  findAllItems,
  findAllItemsByUsername,
  count,
  findUserByEmail,
  userExist,
  unverifiedAttempts,
  createUser,
  findAllUser,
};

export default userService;
