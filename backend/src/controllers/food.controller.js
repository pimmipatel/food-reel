import foodModel from '../models/food.model.js';
import storageService from '../services/storage.service.js';
import likeModel from '../models/likes.model.js';
import saveModel from '../models/save.model.js';
import { v4 as uuid } from 'uuid';

async function createFood(req, res) {
  try {
    if (!req.file || !req.file.buffer) {
      return res.status(400).json({ message: 'No video file uploaded' });
    }

    const fileUploadResult = await storageService.uploadFile(
      req.file.buffer,
      uuid(),
    );

    const foodItem = await foodModel.create({
      name: req.body.name,
      description: req.body.description,
      video: fileUploadResult.url,
      foodPartner: req.foodPartner._id,
    });

    res.status(201).json({
      message: 'Food created successfully',
      food: foodItem,
    });
  } catch (error) {
    console.error('Error creating food:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}

async function getFoodItems(req, res) {
  try {
    const foodItems = await foodModel
      .find({})
      .populate('foodPartner', 'name address profileImage')
      .sort({ createdAt: -1 })
      .lean();

    res.status(200).json({
      message: 'Food items fetched successfully',
      foodItems,
    });
  } catch (error) {
    console.error('Error fetching food items:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}

async function likeFood(req, res) {
  try {
    const { foodId } = req.body;
    const user = req.user;

    if (!foodId) {
      return res.status(400).json({ message: 'foodId is required' });
    }

    const isAlreadyLiked = await likeModel.findOne({
      user: user._id,
      food: foodId,
    });

    if (isAlreadyLiked) {
      await likeModel.deleteOne({
        user: user._id,
        food: foodId,
      });

      await foodModel.findByIdAndUpdate(foodId, {
        $inc: { likeCount: -1 },
      });

      return res.status(200).json({
        message: 'Food unliked successfully',
      });
    }

    const like = await likeModel.create({
      user: user._id,
      food: foodId,
    });

    await foodModel.findByIdAndUpdate(foodId, {
      $inc: { likeCount: 1 },
    });

    res.status(201).json({
      message: 'Food liked successfully',
      like,
    });
  } catch (error) {
    console.error('Error liking food:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}

async function saveFood(req, res) {
  try {
    const { foodId } = req.body;
    const user = req.user;

    if (!foodId) {
      return res.status(400).json({ message: 'foodId is required' });
    }

    const isAlreadySaved = await saveModel.findOne({
      user: user._id,
      food: foodId,
    });

    if (isAlreadySaved) {
      await saveModel.deleteOne({
        user: user._id,
        food: foodId,
      });

      await foodModel.findByIdAndUpdate(foodId, {
        $inc: { savesCount: -1 },
      });

      return res.status(200).json({
        message: 'Food unsaved successfully',
      });
    }

    const save = await saveModel.create({
      user: user._id,
      food: foodId,
    });

    await foodModel.findByIdAndUpdate(foodId, {
      $inc: { savesCount: 1 },
    });

    res.status(201).json({
      message: 'Food saved successfully',
      save,
    });
  } catch (error) {
    console.error('Error saving food:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}

async function getSaveFood(req, res) {
  try {
    const user = req.user;

    const savedFoods = await saveModel
      .find({ user: user._id })
      .populate('food')
      .lean();

    if (!savedFoods || savedFoods.length === 0) {
      return res.status(200).json({
        message: 'No saved foods found',
        savedFoods: [],
      });
    }

    res.status(200).json({
      message: 'Saved foods retrieved successfully',
      savedFoods,
    });
  } catch (error) {
    console.error('Error fetching saved foods:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}

async function searchFood(req, res) {
  try {
    const { q } = req.query;

    if (!q || q.trim() === '') {
      return res.status(400).json({ message: 'Search query is required' });
    }

    const foodItems = await foodModel
      .find({
        $or: [
          { name: { $regex: q, $options: 'i' } },
          { description: { $regex: q, $options: 'i' } },
        ],
      })
      .populate('foodPartner', 'name address profileImage')
      .sort({ createdAt: -1 })
      .lean();

    res.status(200).json({
      message: 'Search results',
      foodItems,
    });
  } catch (error) {
    console.error('Error searching foods:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}

export default {
  createFood,
  getFoodItems,
  likeFood,
  saveFood,
  getSaveFood,
  searchFood,
};
