const express = require('express')
const router = express.Router()
const {userLogin,registerUser} = require ('../contoller/user-controller');
const nodemon = require('nodemon');


router.get('/user_login/:username/:password', userLogin);
router.post('/', registerUser);

module.exports = router;