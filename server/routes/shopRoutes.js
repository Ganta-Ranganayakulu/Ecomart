import express from 'express';
import { createOrUpdateShop, getMyShop, getShops } from '../controllers/shopController.js';
import { authorize, protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', getShops);
router.get('/mine', protect, authorize('owner'), getMyShop);
router.post('/mine', protect, authorize('owner'), createOrUpdateShop);

export default router;
