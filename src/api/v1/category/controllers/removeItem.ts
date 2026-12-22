import { deleteCache } from "@src/infra/redis";
import categoryService from "@src/lib/category";
import { CategoryParams } from "@src/types/category";
import { Request, Response, NextFunction } from "express";

const removeItem = async (
  req: Request<CategoryParams>,
  res: Response,
  next: NextFunction,
) => {
  const { id } = req.params;

  const key = `categories:${id}`;

  try {
    await categoryService.removeItem({ id });
    res.status(204).end();

    deleteCache({
      keys: [key],
      pattern: "categories:_page=*",
    });
  } catch (e: unknown) {
    next(e);
  }
};

export default removeItem;
