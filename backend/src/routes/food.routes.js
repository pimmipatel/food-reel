import express from 'express';
import foodController from '../controllers/food.controller.js';
import {
  authFoodPartnerMiddleware,
  authUserMiddleware,
} from '../middlewares/auth.middleware.js';
import multer from 'multer';

const router = express.Router();

const storage = multer.memoryStorage();
const upload = multer({ storage });

// POST /api/food (create food) [protected - food partner only]
router.post(
  '/',
  authFoodPartnerMiddleware,
  upload.single('video'),
  foodController.createFood,
);

// GET /api/food/all (get all food items) [protected]
router.get('/all', authUserMiddleware, foodController.getFoodItems);

// GET /api/food/search (search food items) [protected]
router.get('/search', authUserMiddleware, foodController.searchFood);

// POST /api/food/like (like food) [protected - users only]
router.post('/like', authUserMiddleware, foodController.likeFood);

// POST /api/food/save (save food) [protected - users only]
router.post('/save', authUserMiddleware, foodController.saveFood);

// GET /api/food/saved (get saved foods) [protected - users only]
router.get('/saved', authUserMiddleware, foodController.getSaveFood);

export default router;
