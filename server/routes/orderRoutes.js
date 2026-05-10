import express from 'express';
import {
  createOrder,
  getMyOrders,
  getOwnerOrders,
  updateOrderStatus
} from '../controllers/orderController.js';
import { authorize, protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', protect, authorize('customer'), createOrder);
router.get('/mine', protect, authorize('customer'), getMyOrders);
router.get('/shop/:shopId', protect, authorize('owner', 'admin'), getOwnerOrders);
router.put('/:id/status', protect, authorize('owner', 'admin'), updateOrderStatus);

export default router;
