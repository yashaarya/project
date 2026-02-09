import express from 'express';
import { getAllProducts, createProduct, updateProduct, deleteProduct, getProductDetails} from '../controllers/productController.js';
import isAuthenticatedUser from '../middlewares/auth.js';

const router = express.Router();

router.route('/products').get(getAllProducts, isAuthenticatedUser);
//router.get('/products', getAllProducts); - 
// Alternative way of defining the route, 
// only difference is that this way we can't chain 
// multiple methods like post, put , delete etc.

router.route('/product/new').post(createProduct);
router.route('/product/:id').put(updateProduct); 
router.route('/product/:id').delete(deleteProduct).get(getProductDetails); 
router.route('/product/:id').get(getProductDetails);

//apifeature routes

export default router;