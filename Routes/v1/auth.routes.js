const express = require("express");
const router = express.Router();
const {
  signup,
  validateOtp,
  setProfile,
  profileImg,
  logout,
  updatePassword,
  otp,
  signin,
} = require("../../Models/v1/auth.model");
const joi = require("joi");
const { checkApiKey, validateJoi, checkToken } = require("../../Utils/middleware");

// router.post('/signup', checkApiKey, signup)

// Sign UP
router.post(
  "/signup",
  checkApiKey,
  validateJoi(
    joi.object({
      email: joi.string().email().required(),
      password: joi.string().required(),
      username: joi.string().required(),
      gender: joi.string().required(),
      phone: joi.string().required(),
    }),
  ),
  signup,
);

// Sign In
router.post("/signin", validateJoi(
  joi.object({
    username: joi.string().required(),
    password: joi.string().required(),
        device_token: joi.string().required(),
    device_type: joi.string().required(),
    device_name: joi.string().required(),
    device_model: joi.string().required(),
    os_version: joi.string().required(),
    uuid: joi.string().required(),
    ip: joi.string().optional()
  })
), checkApiKey, signin);

// Generate Otp
router.post("/generateOtp", checkApiKey, validateJoi(
  joi.object({
    message: joi.string().required(),
    field: joi.string().required(),
  })
), otp);

// Validate OTP
router.post("/validateOtp", checkApiKey, validateOtp);

// Set Profile
router.post("/setProfile", checkApiKey, validateJoi(
    joi.object({
      firstName: joi.string().email().optional(),
      lastName: joi.string().optional(),
      bio: joi.string().optional(),
      user_id: joi.string().optional()
    }), true
  ), setProfile);

// Profile Image
router.post("/profileImg", checkApiKey, validateJoi(
  joi.object({
    profile_url: joi.string().uri().optional(),
    user_id: joi.number().required(),
    device_token: joi.string().required(),
    device_type: joi.string().required(),
    device_name: joi.string().required(),
    device_model: joi.string().required(),
    os_version: joi.string().required(),
    uuid: joi.string().required(),
    ip: joi.string().required()
  })
), profileImg);
router.post("/updatePassword", checkApiKey, updatePassword);
router.post("/logout", checkApiKey, checkToken, logout);

module.exports = router;
