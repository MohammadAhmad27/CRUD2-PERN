import { query } from "../utils/db.js";
import {
  createEmployeeQuery,
  createRoleQuery,
  createTableQuery,
  deleteEmployeeQuery,
  getAllEmployeeQuery,
  getEmployeeQuery,
  updateEmployeeQuery,
} from "../utils/sqlQuery.js";
import { createError } from "../utils/error.js";

export const getAllEmployee = async (req, res, next) => {
  try {
    const response = await query(`
            SELECT to_regclass('employee_details');
            `);
    if (!response.rows[0].to_regclass) {
      await query(createRoleQuery);
      await query(createTableQuery);
    }
    const { rows } = await query(getAllEmployeeQuery);
    res.status(200).json({
      status: 200,
      message: "Employees fetched successfully!",
      data: rows,
    });
  } catch (error) {
    console.log(error.message);
    return next(createError(400, "Couldn't get employees details!"));
  }
};

export const getEmployee = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!id) {
      return next(createError(400, "Employee id is required!"));
    }
    const data = await query(getEmployeeQuery, [id]);
    if (!data.rowCount) {
      return next(createError(400, "Employee doesn't exist!"));
    }
    res.status(200).json({
      status: 200,
      message: "Employee fetched successfully!",
      data: data.rows[0],
    });
  } catch (error) {
    console.log(error.message);
    return next(createError(400, "Couldn't get employee details!"));
  }
};

export const createEmployee = async (req, res, next) => {
  try {
    const { name, email, age, role, salary } = req.body;
    if (!name || !email || !age || !role || !salary) {
      return next(createError(400, "All fields are required!"));
    }
    const { rows } = await query(createEmployeeQuery, [
      name,
      email,
      age,
      role,
      salary,
    ]);
    res.status(201).json({
      status: 201,
      message: "Employee created successfully!",
      data: rows,
    });
  } catch (error) {
    console.log(error.message);
    return next(createError(400, "Couldn't create employee!"));
  }
};

export const updateEmployee = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, email, age, role, salary } = req.body;
    if (!id) {
      return next(createError(400, "Employee id is required!"));
    }
    if (!name && !email && !age && !role && !salary) {
      return next(
        createError(400, "At least one field is required to update!")
      );
    }
    const data = await query(updateEmployeeQuery, [
      name || null,
      email || null,
      age || null,
      role || null,
      salary || null,
      id,
    ]);
    if (!data.rowCount) {
      return next(createError(400, "Employee doesn't exist!"));
    }
    res.status(200).json({
      status: 200,
      message: "Employee details updated successfully!",
      data: data.rows[0],
    });
  } catch (error) {
    console.log(error.message);
    return next(createError(400, "Couldn't update employee details!"));
  }
};

export const deleteEmployee = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!id) {
      return next(createError(400, "Employee id is required!"));
    }
    const data = await query(deleteEmployeeQuery, [id]);
    if (!data.rowCount) {
      return next(createError(400, "Employee doesn't exist!"));
    }
    res.status(200).json({
      status: 200,
      message: "Employee deleted successfully!",
    });
  } catch (error) {
    console.log(error.message);
    return next(createError(400, "Couldn't delete employee details!"));
  }
};
