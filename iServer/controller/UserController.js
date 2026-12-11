
import User from '../model/User.js';
import generateId from '../utils/generateId.js';


// CREATE USER
export const createUser = async (req, res) => {
    try {
        const userId = await generateId('USR', 'user');

        const user = await User.create({
            ...req.body,
            userId
        });

        res.status(201).json({
            message: 'User created successfully',
            user
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// GET ALL USERS
export const getUsers = async (req, res) => {
    try {
        const users = await User.find();

        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// GET USER BY ID
// GET USER BY ID
export const getUserById = async (req, res) => {
    try {
        let user;

        if (req.params.id.startsWith('USR')) {
            user = await User.findOne({
                userId: req.params.id
            });
        } else {
            user = await User.findById(req.params.id);
        }

        if (!user) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

        res.status(200).json(user);

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};
// UPDATE USER
export const updateUser = async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!user) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

        res.status(200).json({
            message: 'User updated successfully',
            user
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// DELETE USER
export const deleteUser = async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

        res.status(200).json({
            message: 'User deleted successfully'
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

