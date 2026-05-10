import express from 'express';
import {
  approveShop,
  getAdminStats,
  getAllShops,
  getAllUsers,
  toggleUserStatus
} from '../controllers/adminController.js';
import { authorize, protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect, authorize('admin'));
router.get('/stats', getAdminStats);
router.get('/users', getAllUsers);
router.patch('/users/:id/toggle', toggleUserStatus);
router.get('/shops', getAllShops);
router.patch('/shops/:id/approve', approveShop);

export default router;
