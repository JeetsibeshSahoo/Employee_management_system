import Employee from '../models/Employee.js';

// @desc    Create a new employee
// @route   POST /api/employees
export const createEmployee = async (req, res, next) => {
  try {
    const { name, email, phone, department, designation, joiningDate, status } = req.body;

    const employee = await Employee.create({
      name,
      email,
      phone,
      department,
      designation,
      joiningDate,
      status,
    });

    res.status(201).json({
      success: true,
      message: 'Employee created successfully',
      data: employee,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all employees (supports ?search= and ?status= query filters)
// @route   GET /api/employees
export const getAllEmployees = async (req, res, next) => {
  try {
    const { search, status } = req.query;
    const filter = {};

    if (status && ['Active', 'Inactive'].includes(status)) {
      filter.status = status;
    }

    if (search && search.trim()) {
      const escapedSearch = search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(escapedSearch, 'i');
      filter.$or = [
        { name: regex },
        { email: regex },
        { department: regex },
        { designation: regex },
      ];
    }

    const employees = await Employee.find(filter).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: employees.length,
      data: employees,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get a single employee by ID
// @route   GET /api/employees/:id
export const getEmployeeById = async (req, res, next) => {
  try {
    const employee = await Employee.findById(req.params.id);

    if (!employee) {
      const error = new Error('Employee not found');
      error.statusCode = 404;
      return next(error);
    }

    res.status(200).json({
      success: true,
      data: employee,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update an employee by ID
// @route   PUT /api/employees/:id
export const updateEmployee = async (req, res, next) => {
  try {
    const { name, email, phone, department, designation, joiningDate, status } = req.body;

    const employee = await Employee.findByIdAndUpdate(
      req.params.id,
      { name, email, phone, department, designation, joiningDate, status },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!employee) {
      const error = new Error('Employee not found');
      error.statusCode = 404;
      return next(error);
    }

    res.status(200).json({
      success: true,
      message: 'Employee updated successfully',
      data: employee,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete an employee by ID
// @route   DELETE /api/employees/:id
export const deleteEmployee = async (req, res, next) => {
  try {
    const employee = await Employee.findByIdAndDelete(req.params.id);

    if (!employee) {
      const error = new Error('Employee not found');
      error.statusCode = 404;
      return next(error);
    }

    res.status(200).json({
      success: true,
      message: 'Employee deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};