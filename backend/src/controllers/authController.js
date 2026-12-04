const authService = require('../services/authService');
const authModel = require('../models/authModel');
const { sendSuccess } = require('../utils/apiResponse');
const { AppError } = require('../middleware/errorHandler');

async function register(req, res, next) {
  try {
    const { fullName, email, phone, password } = req.body;
    const result = await authService.registerCustomer({ fullName, email, phone, password });
    return sendSuccess(res, {
      statusCode: 201,
      message: 'Account created successfully.',
      data: result,
    });
  } catch (error) {
    return next(error);
  }
}

async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const result = await authService.loginCustomer({ email, password });
    return sendSuccess(res, {
      statusCode: 200,
      message: 'Logged in successfully.',
      data: result,
    });
  } catch (error) {
    return next(error);
  }
}

async function getMe(req, res, next) {
  try {
    const user = await authModel.findUserById(req.user.id);
    if (!user) {
      return next(new AppError('Account not found.', 404));
    }
    return sendSuccess(res, {
      statusCode: 200,
      message: 'Customer profile loaded.',
      data: { user },
    });
  } catch (error) {
    return next(error);
  }
}

async function adminLogin(req, res, next) {
  try {
    const { email, password } = req.body;
    const result = await authService.loginAdmin({ email, password });
    return sendSuccess(res, {
      statusCode: 200,
      message: 'Admin logged in successfully.',
      data: result,
    });
  } catch (error) {
    return next(error);
  }
}

async function getAdminMe(req, res, next) {
  try {
    const admin = await authModel.findAdminById(req.admin.id);
    if (!admin) {
      return next(new AppError('Admin account not found.', 404));
    }
    return sendSuccess(res, {
      statusCode: 200,
      message: 'Admin profile loaded.',
      data: { admin },
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  register,
  login,
  getMe,
  adminLogin,
  getAdminMe,
};
