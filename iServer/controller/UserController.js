
import User from '../model/User.js';

// CREATE USER
export const createUser = async (req, res) => {
    try {
        const user = new User({
            name: req.body.name,
            email: req.body.email,
            password: req.body.password,
            role: req.body.role,
            isActive: req.body.isActive,
            userId: req.body.userId
        });

        await user.save();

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
        res.status(500).json({ message: error.message });
    }
};

// GET USER BY ID
export const getUserById = async (req, res) => {
    try {
        const user = req.params.id.startsWith('USR')
            ? await User.findOne({ userId: req.params.id })
            : await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.status(200).json(user);

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// UPDATE USER
export const updateUser = async (req, res) => {
    try {
        const filter = req.params.id.startsWith('USR')
            ? { userId: req.params.id }
            : { _id: req.params.id };

        const user = await User.findOneAndUpdate(
            filter,
            req.body,
            { new: true, runValidators: true }
        );

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.status(200).json({
            message: 'User updated successfully',
            user
        });

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// DELETE USER
export const deleteUser = async (req, res) => {
    try {
        const user = await User.findOneAndDelete({
            userId: req.params.id
        });

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.status(200).json({
            message: 'User deleted successfully'
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
