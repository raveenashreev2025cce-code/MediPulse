
import express from 'express';

import {
    createDoctor,
    getDoctors,
    getDoctorById,
    updateDoctor,
    deleteDoctor
} from '../controller/DoctorController.js';

const router = express.Router();

// CREATE DOCTOR
router.post('/', createDoctor);

// GET ALL DOCTORS
router.get('/', getDoctors);

// GET DOCTOR BY ID
router.get('/:id', getDoctorById);

// UPDATE DOCTOR
router.put('/:id', updateDoctor);

// DELETE DOCTOR
router.delete('/:id', deleteDoctor);

export default router;
