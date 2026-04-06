import express from 'express';
import foodPartnerController from '../controllers/foodpartner.controller.js';
import { authFoodPartnerMiddleware } from '../middlewares/auth.middleware.js';
import multer from 'multer';

const storage = multer.memoryStorage();
const upload = multer({ storage });

const router = express.Router();

// GET /api/food-partner/me (protected)
router.get(
  '/me',
  authFoodPartnerMiddleware,
  foodPartnerController.getCurrentFoodPartner,
);

// POST /api/food-partner/me/photo (protected) - upload profile image
router.post(
  '/me/photo',
  authFoodPartnerMiddleware,
  upload.single('profileImage'),
  foodPartnerController.updateProfileImage,
);

// GET /api/food-partner/:id (public)
router.get('/:id', foodPartnerController.getFoodPartnerById);

export default router;
