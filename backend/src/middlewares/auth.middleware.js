import jwt from 'jsonwebtoken';
import User from '../models/user.model.js';
import FoodPartner from '../models/foodpartner.model.js';

export const authFoodPartnerMiddleware = async (req, res, next) => {
  const authHeader = req.header('Authorization');
  const cookieToken = req.cookies?.token;
  const bearerToken = authHeader?.startsWith('Bearer ')
    ? authHeader.split(' ')[1]
    : null;
  const token =
    cookieToken || bearerToken || req.body?.token || req.query?.token;

  if (!token) {
    return res.status(401).json({ message: 'Unauthorized person' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const foodPartner = await FoodPartner.findById(decoded.id);
    if (!foodPartner) {
      return res
        .status(401)
        .json({ message: 'Unauthorized please login first' });
    }
    req.foodPartner = foodPartner;
    next();
  } catch (err) {
    return res
      .status(401)
      .json({ message: 'Unauthorized please login first.' });
  }
};

export const authUserMiddleware = async (req, res, next) => {
  const authHeader = req.header('Authorization');
  const cookieToken = req.cookies?.token;
  const bearerToken = authHeader?.startsWith('Bearer ')
    ? authHeader.split(' ')[1]
    : null;
  const token =
    cookieToken || bearerToken || req.body?.token || req.query?.token;

  if (!token) {
    return res.status(401).json({ message: 'Please login first' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(401).json({ message: 'Invalid token' });
    }
    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid token' });
  }
};

export default { authFoodPartnerMiddleware, authUserMiddleware };
