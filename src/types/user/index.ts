import { z } from "zod";
import userValidations from "@src/validations/user";

export type UserQuery = z.infer<typeof userValidations.getUsersQuerySchema>;
