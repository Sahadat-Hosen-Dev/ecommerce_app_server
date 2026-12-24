import createReviewByProductId from "./createReviewByProductId";
import findAllItems from "./findAllItems";
import findAllReviewsByProductId from "./findAllReviewsByProductId";
import removeItem from "./removeItem";
import updateItem from "./updateItem";
const reviewControllers = {
  findAllItems,
  updateItem,
  removeItem,
  createReviewByProductId,
  findAllReviewsByProductId,
};

export default reviewControllers;
