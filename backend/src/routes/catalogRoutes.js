const express = require('express');
const catalogController = require('../controllers/catalogController');

const router = express.Router();

router.get('/categories', catalogController.listCategories);
router.get('/brands', catalogController.listBrands);
router.get('/products', catalogController.listProducts);
router.get('/products/:slug', catalogController.getProduct);

module.exports = router;
