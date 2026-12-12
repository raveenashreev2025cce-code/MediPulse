
import mongoose from 'mongoose';

const doctorSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    specialization: {
        type: String,
        required: true
    },

    qualification: {
        type: String,
        required: true
    },

    experience: {
        type: Number,
        required: true
    },

    phone: {
        type: String,
        required: true
    },

    consultationFee: {
        type: Number,
        required: true
    },

    availability: {
        type: Boolean,
        default: true
    },

    doctorId: {
        type: String,
        unique: true,
        required: true
    },

    userId: {
        type: String,
        required: true,
        unique: true
    }

}, {
    timestamps: true
});

const Doctor = mongoose.model('Doctor', doctorSchema);

export default Doctor;