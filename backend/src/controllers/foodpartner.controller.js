import mongoose from 'mongoose';
import { v4 as uuid } from 'uuid';
import storageService from '../services/storage.service.js';
import foodPartnerModel from '../models/foodpartner.model.js';
import foodModel from '../models/food.model.js';

async function getFoodPartnerById(req, res) {
  try {
    const foodPartnerId = req.params.id;

    if (foodPartnerId && !mongoose.Types.ObjectId.isValid(foodPartnerId)) {
      return res.status(400).json({ message: 'Invalid food partner id' });
    }

    const foodPartner = await foodPartnerModel.findById(foodPartnerId);

    if (!foodPartner) {
      return res.status(404).json({ message: 'Food partner not found' });
    }

    const foodItemsByFoodPartner = await foodModel.find({
      foodPartner: foodPartnerId,
    });

    res.status(200).json({
      message: 'Food partner retrieved successfully',
      foodPartner: {
        ...foodPartner.toObject(),
        foodItems: foodItemsByFoodPartner,
      },
    });
  } catch (error) {
    console.error('Error fetching food partner:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}

async function getCurrentFoodPartner(req, res) {
  try {
    // auth middleware should populate req.foodPartner
    const fp = req.foodPartner;
    if (!fp) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    const foodItemsByFoodPartner = await foodModel.find({
      foodPartner: fp._id,
    });

    res.status(200).json({
      message: 'Current food partner retrieved successfully',
      foodPartner: {
        ...fp.toObject(),
        foodItems: foodItemsByFoodPartner,
      },
    });
  } catch (error) {
    console.error('Error fetching current food partner:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}

async function updateProfileImage(req, res) {
  try {
    // req.foodPartner should be set by auth middleware
    const fp = req.foodPartner;
    if (!fp) return res.status(401).json({ message: 'Unauthorized' });

    if (!req.file || !req.file.buffer) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const uploadResult = await storageService.uploadFile(req.file.buffer, uuid());

    const updated = await foodPartnerModel.findByIdAndUpdate(
      fp._id,
      { profileImage: uploadResult.url },
      { new: true },
    );

    res.status(200).json({
      message: 'Profile image updated',
      foodPartner: updated,
    });
  } catch (error) {
    console.error('Error updating profile image:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}

export default {
  getFoodPartnerById,
  getCurrentFoodPartner,
  updateProfileImage,
};
