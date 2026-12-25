import { z } from "zod";
import userValidations from "@src/validations/user";

export type UserQuery = z.infer<typeof userValidations.getUsersQuerySchema>;

export type UpdateProfileInput = z.infer<
  typeof userValidations.updateProfileSchema
>;
