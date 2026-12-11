import asyncHandler from 'express-async-handler'
import UserModel from '../models/user.js'

const getUsers = asyncHandler(async (req, res) => {
    /* const users = await UserModel.findAll();
    res.status(200).json(users); */
    //return UserModel.orm.public.User.select(...publicFields).all();
    const users = await UserModel.findAll();
    res.status(200).json(users);
});

const postUsers = asyncHandler(async (req, res) => {
    const { name, email, password } = req.body;
    const newUser = await UserModel.createUser({ name, email, password });
    res.status(201).json(newUser);
});

export { getUsers, postUsers };