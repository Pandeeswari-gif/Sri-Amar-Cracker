const express = require('express');
const router = express.Router();
const { getApprovedReviews, getProductReviews, addReview } = require('../controllers/reviewController');
const { protect } = require('../middleware/auth');

router.get('/approved', getApprovedReviews);
router.get('/product/:productId', getProductReviews);
router.post('/', protect, addReview);

module.exports = router;
