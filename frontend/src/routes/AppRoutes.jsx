import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import UserRegister from '../pages/auth/UserRegister';
import ChooseRegister from '../pages/auth/ChooseRegister';
import UserLogin from '../pages/auth/UserLogin';
import FoodPartnerRegister from '../pages/auth/FoodPartnerRegister';
import FoodPartnerLogin from '../pages/auth/FoodPartnerLogin';
import ChooseLogin from '../pages/auth/ChooseLogin';
import Home from '../general/Home';
import Saved from '../general/Saved';
import BottomNav from '../components/BottomNav';
import CreateFood from '../pages/food-partner/CreateFood';
import Profile from '../pages/food-partner/Profile';
import Search from '../general/Search';
import ProtectedRoute from '../components/ProtectedRoute';

const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        {/* Auth Routes */}
        <Route path="/register" element={<ChooseRegister />} />
        <Route path="/user/register" element={<UserRegister />} />
        <Route path="/login" element={<ChooseLogin />} />
        <Route path="/user/login" element={<UserLogin />} />
        <Route
          path="/food-partner/register"
          element={<FoodPartnerRegister />}
        />
        <Route path="/food-partner/login" element={<FoodPartnerLogin />} />

        {/* Main Feed (Instagram style reels) */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Home />
              <BottomNav />
            </ProtectedRoute>
          }
        />

        {/* Search */}
        <Route
          path="/search"
          element={
            <ProtectedRoute>
              <Search />
              <BottomNav />
            </ProtectedRoute>
          }
        />

        {/* Create Food (Food Partner only) */}
        <Route path="/create-food" element={
          <ProtectedRoute allowedTypes={['partner']}>
            <CreateFood />
            <BottomNav />
          </ProtectedRoute>} />

        {/* Saved Foods */}
        <Route
          path="/saved"
          element={
            <ProtectedRoute allowedTypes={['user']}>
              <Saved />
              <BottomNav />
            </ProtectedRoute>
          }
        />

        {/* Food Partner Profile */}
        <Route path="/food-partner/profile" element={
          <ProtectedRoute allowedTypes={['partner']}>
               <Profile />
               <BottomNav />
          </ProtectedRoute>
             } />
        <Route path="/food-partner/:id" element={ <>
               <Profile />
               <BottomNav />
             </>} />

        {/* User Profile */}
        <Route path="/profile" element={
          <ProtectedRoute allowedTypes={['user']}>
               <Profile />
               <BottomNav />
          </ProtectedRoute>
             } />
      </Routes>
    </Router>
  );
};

export default AppRoutes;
