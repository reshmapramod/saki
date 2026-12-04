const catalogModel = require('../models/catalogModel');
const { sendSuccess } = require('../utils/apiResponse');
const { AppError } = require('../middleware/errorHandler');

async function listCategories(_req, res, next) {
  try {
    const categories = await catalogModel.getActiveCategories();
    return sendSuccess(res, {
      statusCode: 200,
      message: 'Categories loaded.',
      data: { categories },
    });
  } catch (error) {
    return next(error);
  }
}

async function listBrands(_req, res, next) {
  try {
    const brands = await catalogModel.getActiveBrands();
    return sendSuccess(res, {
      statusCode: 200,
      message: 'Brands loaded.',
      data: { brands },
    });
  } catch (error) {
    return next(error);
  }
}

async function listProducts(req, res, next) {
  try {
    const { items, pagination } = await catalogModel.getProducts(req.query);
    return sendSuccess(res, {
      statusCode: 200,
      message: 'Products loaded.',
      data: { products: items },
      pagination,
    });
  } catch (error) {
    return next(error);
  }
}

async function getProduct(req, res, next) {
  try {
    const result = await catalogModel.getProductBySlug(req.params.slug);
    if (!result) {
      return next(new AppError('Product not found.', 404));
    }
    return sendSuccess(res, {
      statusCode: 200,
      message: 'Product details loaded.',
      data: result,
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  listCategories,
  listBrands,
  listProducts,
  getProduct,
};
