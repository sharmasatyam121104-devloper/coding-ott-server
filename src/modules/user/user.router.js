import { Router } from 'express'
import { login, me, signup } from './user.controller.js';
import { authMiddleware } from '../../middlewares/authmiddleware.js';

const UserRouter = Router()

UserRouter.post('/login', login)
UserRouter.post('/signup', signup)
UserRouter.get('/me', authMiddleware, me)


export default UserRouter;