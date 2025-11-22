const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const verifyToken = require('../middlewares/verifyToken');


router.post('/signup', userController.PostSignup);
router.post('/login', userController.PostSignin)
router.get('/logout', userController.UserLogout);


module.exports = router;