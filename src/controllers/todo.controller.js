const Todo = require("../models/todo.model");
const ApiError = require("../utils/ApiError");
const ApiResponse = require("../utils/ApiResponse");

// @desc    Get all todos
// @route   GET /api/todos
const getAllTodos = async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 10,
      completed,
      priority,
      sort = "-createdAt",
    } = req.query;

    const filter = {};
    if (completed !== undefined) {
      filter.completed = completed === "true";
    }
    if (priority) {
      filter.priority = priority;
    }

    const pageNum = Math.max(1, parseInt(page, 10));
    const limitNum = Math.min(100, Math.max(1, parseInt(limit, 10)));
    const skip = (pageNum - 1) * limitNum;

    const [todos, total] = await Promise.all([
      Todo.find(filter).sort(sort).skip(skip).limit(limitNum).lean(),
      Todo.countDocuments(filter),
    ]);

    const response = new ApiResponse(200, {
      todos,
      pagination: {
        currentPage: pageNum,
        totalPages: Math.ceil(total / limitNum),
        totalItems: total,
        itemsPerPage: limitNum,
      },
    });

    res.status(200).json(response);
  } catch (error) {
    next(error);
  }
};

// @desc    Get single todo by ID
// @route   GET /api/todos/:id
const getTodoById = async (req, res, next) => {
  try {
    const todo = await Todo.findById(req.params.id).lean();

    if (!todo) {
      throw new ApiError(404, "Todo not found");
    }

    res.status(200).json(new ApiResponse(200, { todo }));
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new todo
// @route   POST /api/todos
const createTodo = async (req, res, next) => {
  try {
    const { title, description, priority, dueDate } = req.body;

    const todo = await Todo.create({
      title,
      description,
      priority,
      dueDate: dueDate || null,
    });

    res.status(201).json(new ApiResponse(201, { todo }, "Todo created successfully"));
  } catch (error) {
    next(error);
  }
};

// @desc    Update a todo
// @route   PUT /api/todos/:id
const updateTodo = async (req, res, next) => {
  try {
    const { title, description, completed, priority, dueDate } = req.body;

    const updateData = {};
    if (title !== undefined) updateData.title = title;
    if (description !== undefined) updateData.description = description;
    if (completed !== undefined) updateData.completed = completed;
    if (priority !== undefined) updateData.priority = priority;
    if (dueDate !== undefined) updateData.dueDate = dueDate;

    const todo = await Todo.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    }).lean();

    if (!todo) {
      throw new ApiError(404, "Todo not found");
    }

    res.status(200).json(new ApiResponse(200, { todo }, "Todo updated successfully"));
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a todo
// @route   DELETE /api/todos/:id
const deleteTodo = async (req, res, next) => {
  try {
    const todo = await Todo.findByIdAndDelete(req.params.id).lean();

    if (!todo) {
      throw new ApiError(404, "Todo not found");
    }

    res.status(200).json(new ApiResponse(200, null, "Todo deleted successfully"));
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllTodos,
  getTodoById,
  createTodo,
  updateTodo,
  deleteTodo,
};
