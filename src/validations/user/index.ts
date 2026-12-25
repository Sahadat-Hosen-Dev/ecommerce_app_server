import { z } from "zod";

export const getUsersQuerySchema = z.object({
  page: z
    .string()
    .optional()
    .transform((val) => (val ? parseInt(val, 10) : 1))
    .refine((val) => val > 0, { message: "Page must be greater than 0" }),

  limit: z
    .string()
    .optional()
    .transform((val) => (val ? parseInt(val, 10) : 10))
    .refine((val) => val > 0, { message: "Limit must be greater than 0" }),

  sort_type: z.enum(["asc", "desc"]).optional().default("desc"),

  sort_by: z
    .enum(["updatedAt", "createdAt", "username"])
    .optional()
    .default("updatedAt"),

  search: z.string().optional().default(""),
});

const userValidations = {
  getUsersQuerySchema,
};

export default userValidations;
