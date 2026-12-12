
import Doctor from '../model/Doctor.js';

// CREATE DOCTOR
export const createDoctor = async (req, res) => {
    try {
        const doctor = new Doctor(req.body);

        await doctor.save();

        res.status(201).json({
            message: 'Doctor created successfully',
            doctor
        });

    } catch (error) {
        res.status(500).json({
            message: 'Doctor creation failed',
            error: error.message
        });
    }
};

// GET ALL DOCTORS
export const getDoctors = async (req, res) => {
    try {
        const doctors = await Doctor.find();

        res.status(200).json(doctors);

    } catch (error) {
        res.status(500).json({
            message: 'Failed to fetch doctors',
            error: error.message
        });
    }
};

// GET DOCTOR BY ID
export const getDoctorById = async (req, res) => {
    try {
        const doctor = await Doctor.findOne({
            doctorId: req.params.id
        });

        if (!doctor) {
            return res.status(404).json({
                message: 'Doctor not found'
            });
        }

        res.status(200).json(doctor);

    } catch (error) {
        res.status(500).json({
            message: 'Failed to fetch doctor',
            error: error.message
        });
    }
};

// UPDATE DOCTOR
export const updateDoctor = async (req, res) => {
    try {
        const doctor = await Doctor.findOneAndUpdate(
            { doctorId: req.params.id },
            req.body,
            { new: true, runValidators: true }
        );

        if (!doctor) {
            return res.status(404).json({
                message: 'Doctor not found'
            });
        }

        res.status(200).json({
            message: 'Doctor updated successfully',
            doctor
        });

    } catch (error) {
        res.status(500).json({
            message: 'Doctor update failed',
            error: error.message
        });
    }
};

// DELETE DOCTOR
export const deleteDoctor = async (req, res) => {
    try {
        const doctor = await Doctor.findOneAndDelete({
            doctorId: req.params.id
        });

        if (!doctor) {
            return res.status(404).json({
                message: 'Doctor not found'
            });
        }

        res.status(200).json({
            message: 'Doctor deleted successfully'
        });

    } catch (error) {
        res.status(500).json({
            message: 'Doctor deletion failed',
            error: error.message
        });
    }
};
