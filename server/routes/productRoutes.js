import express from 'express';
import {
  createProduct,
  deleteProduct,
  getOwnerProducts,
  getProductById,
  getProducts,
  updateProduct
} from '../controllers/productController.js';
import { authorize, protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', getProducts);
router.get('/mine', protect, authorize('owner'), getOwnerProducts);
router.get('/:id', getProductById);
router.post('/', protect, authorize('owner'), createProduct);
router.put('/:id', protect, authorize('owner', 'admin'), updateProduct);
router.delete('/:id', protect, authorize('owner', 'admin'), deleteProduct);

export default router;
