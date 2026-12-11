import { Router } from 'express';
import * as userController from '../controller/userController.js';

 const userRouter = Router();

userRouter.get('/users/api', userController.getUsers);
userRouter.post('/users', userController.postUsers);

export default userRouter;