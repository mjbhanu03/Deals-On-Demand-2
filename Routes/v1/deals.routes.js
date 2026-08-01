const express = require('express')
const {getAllCategories, fetchDeals, fetchSingleDeal, getComments, bookmark, bookmarkPosts, rating, addComment, deleteComment, notification, deleteNotification, reportPost, userProfile, follow, following, followers, createPost, deletePost} = require('../../Models/v1/deals.models')
const { checkApiKey, checkToken, validateJoi } = require('../../Utils/middleware')
const Joi = require('joi')
const router = express.Router()

// router.get('/hello', checkApiKey, checkToken, hello)
router.post('/getAllCategories', checkApiKey, checkToken, 
  validateJoi(Joi.object({
    latitude: Joi.number().optional(),
    longitude: Joi.number().optional()
  }), true), getAllCategories)

// Fetch all deals with also category, minimum, maximum distance
router.post('/fetchDeals', checkApiKey, checkToken, validateJoi(
  Joi.object({
    minimumDistance: Joi.number().optional(),
    maximumDistance: Joi.number().optional(),
    category: Joi.number().optional(),
    page: Joi.number().optional(),
    size: Joi.number().optional(),
        latitude: Joi.number().optional(),
    longitude: Joi.number().optional()
  }), true
), fetchDeals)

// Fetch single deal
router.post('/fetchSingleDeal',checkApiKey, checkToken, validateJoi(
  Joi.object({
    post_id: Joi.number().required()
  })
), fetchSingleDeal)

// Get Comments
router.post('/getComments', checkApiKey, checkToken, validateJoi(
  Joi.object({post_id: Joi.number().required()})
), getComments)

// Add/Remove Bookmark
router.post('/bookmark', checkApiKey, checkToken, validateJoi(
  Joi.object({post_id: Joi.number().required()})
), bookmark)

// Check self bookmark posts
router.get('/bookmarkPosts', checkApiKey, checkToken, bookmarkPosts)

// Insert Rating
router.post('/rating', checkApiKey, checkToken, validateJoi(
  Joi.object(
    {
      post_id: Joi.number().required(),
      rating: Joi.number().required()
    }
)
), rating)

// Add Comment
router.post('/addComment', checkApiKey, checkToken, validateJoi(
  Joi.object(
    {
      post_id: Joi.number().required(),
      comment_description: Joi.string().required()
    }
)
), addComment)

// Delete Comment
router.post('/deleteComment', checkApiKey, checkToken, validateJoi(
  Joi.object(
    {
      comment_id: Joi.number().required()
    }
)
), deleteComment)

// Fetch All Notification
router.get('/notification', checkApiKey, checkToken, notification)

// Delete Notification
router.post('/deleteNotification', checkApiKey, checkToken, validateJoi(
  Joi.object(
    {
      notification_id: Joi.number().required()
    }
)
), deleteNotification)

// User Report 
router.post('/reportPost', checkApiKey, checkToken, validateJoi(
  Joi.object(
    {
      post_id: Joi.number().required(),
      report_text: Joi.string().required()
    }
)
), reportPost)

// Create Post
router.post(
  '/createPost',
  checkApiKey,
  checkToken,
  validateJoi(
    Joi.object({
      post_details: Joi.object({
        business_id: Joi.number().required(),
        category_id: Joi.number().required(),
        title: Joi.string().required(),
        description: Joi.string().allow('').optional(),
        link: Joi.string().uri().allow('').optional(),
        latitude: Joi.number().optional(),
        longitude: Joi.number().optional()
      }).required(),

      post_data: Joi.array().items(
        Joi.object({
          type: Joi.string().valid('image', 'video').required(),
          url: Joi.string().uri().required()
        })
      ).optional(),

      hashtags: Joi.array().items(
        Joi.number()
      ).optional()
    })
  ),
  createPost
);

// Delete Post
router.post('/deletePost', checkApiKey, checkToken, validateJoi(
  Joi.object({post_id: Joi.number().required()})
), deletePost)

module.exports = router