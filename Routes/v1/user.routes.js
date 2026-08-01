const express = require('express')
const { editProfile, changePassword, following, follow, followers, userProfile } = require('../../Models/v1/user.models')
const { checkApiKey, checkToken, validateJoi } = require('../../Utils/middleware')
const Joi = require('joi')
const router = express.Router()

// Edit Profile
router.post(
  "/editProfile",
  checkApiKey,
  checkToken,
  validateJoi(
    Joi.object({
      username: Joi.string().required(),
      first_name: Joi.string().required(),
      last_name: Joi.string().required(),
      phone: Joi.number().required(),
      email: Joi.string().email().required(),
      bio: Joi.string().required(),
      profile_url: Joi.string().required(),
    }),
  ),
  editProfile,
);

// Change Password
router.post('/changePassword', checkApiKey, checkToken, 
  validateJoi(Joi.object({
    currentPassword: Joi.string().required(),
    newPassword: Joi.string().required()
  }), true), changePassword)


// Fetch All User Profile
router.get('/userProfile', checkApiKey, checkToken, userProfile)


// Add/Remove Follow
router.post('/follow', checkApiKey, checkToken, validateJoi(
  Joi.object({user_id: Joi.number().required()})
), follow)


// Fetch All Following
router.post('/following', checkApiKey, checkToken, validateJoi(
  Joi.object({user_id: Joi.number().required()})
), following)

// Fetch All Followers
router.post('/followers', checkApiKey, checkToken, validateJoi(
  Joi.object({user_id: Joi.number().required()})
), followers)

module.exports=router