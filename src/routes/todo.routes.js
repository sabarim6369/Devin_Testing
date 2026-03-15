const express = require("express");
const { body, param, query } = require("express-validator");
const validate = require("../middleware/validate");
const {
  getAllTodos,
  getTodoById,
  createTodo,
  updateTodo,
  deleteTodo,
} = require("../controllers/todo.controller");

const router = express.Router();

const mongoIdValidation = [
  param("id").isMongoId().withMessage("Invalid todo ID format"),
];

const createTodoValidation = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Title is required")
    .isLength({ max: 200 })
    .withMessage("Title cannot exceed 200 characters"),
  body("description")
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage("Description cannot exceed 1000 characters"),
  body("priority")
    .optional()
    .isIn(["low", "medium", "high"])
    .withMessage("Priority must be low, medium, or high"),
  body("dueDate")
    .optional({ values: "null" })
    .isISO8601()
    .withMessage("Due date must be a valid ISO 8601 date"),
];

const updateTodoValidation = [
  ...mongoIdValidation,
  body("title")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Title cannot be empty")
    .isLength({ max: 200 })
    .withMessage("Title cannot exceed 200 characters"),
  body("description")
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage("Description cannot exceed 1000 characters"),
  body("completed")
    .optional()
    .isBoolean()
    .withMessage("Completed must be a boolean"),
  body("priority")
    .optional()
    .isIn(["low", "medium", "high"])
    .withMessage("Priority must be low, medium, or high"),
  body("dueDate")
    .optional({ values: "null" })
    .isISO8601()
    .withMessage("Due date must be a valid ISO 8601 date"),
];

const listTodosValidation = [
  query("page")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Page must be a positive integer"),
  query("limit")
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage("Limit must be between 1 and 100"),
  query("completed")
    .optional()
    .isIn(["true", "false"])
    .withMessage("Completed must be true or false"),
  query("priority")
    .optional()
    .isIn(["low", "medium", "high"])
    .withMessage("Priority must be low, medium, or high"),
];

router.get("/", validate(listTodosValidation), getAllTodos);
router.get("/:id", validate(mongoIdValidation), getTodoById);
router.post("/", validate(createTodoValidation), createTodo);
router.put("/:id", validate(updateTodoValidation), updateTodo);
router.delete("/:id", validate(mongoIdValidation), deleteTodo);

module.exports = router;
