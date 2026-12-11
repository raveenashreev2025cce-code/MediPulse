
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    password: {
        type: String,
        required: true
    },

    role: {
        type: String,
        enum: ['user', 'doctor', 'patient'],
        default: 'patient'
    },

    isActive: {
        type: Boolean,
        default: true
    },

userId: {
    type: String,
    unique: true,
    required: true
},


}, {
    timestamps: true
});

const User = mongoose.model('User', userSchema);

export default User;
