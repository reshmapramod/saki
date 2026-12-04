const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const env = require('../config/env');
const authModel = require('../models/authModel');
const { AppError } = require('../middleware/errorHandler');

const SALT_ROUNDS = 10;

function signCustomerToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email, type: 'customer' },
    env.jwt.secret,
    { expiresIn: env.jwt.expiresIn }
  );
}

function signAdminToken(admin) {
  return jwt.sign(
    { id: admin.id, email: admin.email, role: admin.role, type: 'admin' },
    env.jwt.adminSecret,
    { expiresIn: env.jwt.adminExpiresIn }
  );
}

async function registerCustomer({ fullName, email, phone, password }) {
  const existing = await authModel.findUserByEmail(email);
  if (existing) {
    throw new AppError('An account with this email already exists.', 409);
  }

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
  const user = await authModel.createUser({
    fullName: fullName.trim(),
    email: email.trim().toLowerCase(),
    phone: phone.trim(),
    passwordHash,
  });

  const token = signCustomerToken(user);
  return { user, token };
}

async function loginCustomer({ email, password }) {
  const user = await authModel.findUserByEmail(email.trim().toLowerCase());
  if (!user || !user.is_active) {
    throw new AppError('Invalid email or password.', 401);
  }

  const isMatch = await bcrypt.compare(password, user.password_hash);
  if (!isMatch) {
    throw new AppError('Invalid email or password.', 401);
  }

  const safeUser = {
    id: user.id,
    full_name: user.full_name,
    email: user.email,
    phone: user.phone,
    created_at: user.created_at,
  };

  const token = signCustomerToken(safeUser);
  return { user: safeUser, token };
}

async function loginAdmin({ email, password }) {
  const admin = await authModel.findAdminByEmail(email.trim().toLowerCase());
  if (!admin || !admin.is_active) {
    throw new AppError('Invalid admin credentials.', 401);
  }

  const isMatch = await bcrypt.compare(password, admin.password_hash);
  if (!isMatch) {
    throw new AppError('Invalid admin credentials.', 401);
  }

  const safeAdmin = {
    id: admin.id,
    name: admin.name,
    email: admin.email,
    role: admin.role,
  };

  const token = signAdminToken(safeAdmin);
  return { admin: safeAdmin, token };
}

module.exports = {
  registerCustomer,
  loginCustomer,
  loginAdmin,
};
