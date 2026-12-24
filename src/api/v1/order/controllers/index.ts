import create from "./create";
import findAllItems from "./findAllItems";
import findAllItemsByUserId from "./findAllItemsByUserId";
import findItemById from "./findItemById";
import removeItem from "./removeItem";
import updateStatus from "./updateStatus";

const orderControllers = {
  create,
  findAllItems,
  findAllItemsByUserId,
  updateStatus,
  removeItem,
  findItemById,
};

export default orderControllers;
