const express = require('express')
const userRouter = express.Router()
const userController = require('../controller/userController')


// create user
userRouter.post('/create', userController.createUser)
// login user
userRouter.post('/login', userController.loginUser)

// get users
userRouter.get('/get', userController.getAllUsers)

// update users
userRouter.put('/update/:id', userController.updateUser)

// delete users
userRouter.delete('/delete/:id', userController.deleteUser)


module.exports = userRouter;