import { deleteCache } from "@src/infra/redis";
import categoryService from "@src/lib/category";
import {
  ICategory,
  UpdateCategoryBody,
  CategoryParams,
} from "@src/types/category";
import { GetResponse } from "@src/types/common";
import { Request, Response, NextFunction } from "express";
const updateItem = async (
  req: Request<CategoryParams, {}, UpdateCategoryBody>,
  res: Response<GetResponse>,
  next: NextFunction,
) => {
  const { id } = req.params;
  const { name } = req.body;

  const key = `categories:${id}`;
  try {
    const category: ICategory = await categoryService.updateItem({ id, name });

    const response = {
      code: 200,
      message: "Category updated successfully",
      data: category,
      links: {
        self: `/api/v1/categories/${category._id}`,
      },
    };

    res.status(200).json(response);

    deleteCache({
      keys: [key],
      pattern: "categories:_page=*",
    });
  } catch (e: unknown) {
    next(e);
  }
};

export default updateItem;
