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

export const updateProfileSchema = z
  .object({
    fullName: z.string().trim().min(1, "fullName cannot be empty").optional(),
    phone: z.string().trim().min(1, "phone cannot be empty").optional(),
    address: z.string().trim().min(1, "address cannot be empty").optional(),
  })
  .strict()
  .refine((body) => Object.keys(body).length > 0, {
    message: "Provide at least one field to update",
  });

const userValidations = {
  getUsersQuerySchema,
  updateProfileSchema,
};

export default userValidations;
