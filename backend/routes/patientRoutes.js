const express = require('express');
const router = express.Router();
const { getAppointments, bookAppointment, getMedicalHistory, getDoctorsList } = require('../controllers/patientController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect);

router.get('/doctors', getDoctorsList);
router.get('/appointments', authorize('patient'), getAppointments);
router.post('/appointments', authorize('patient'), bookAppointment);
router.get('/medical-history', authorize('patient'), getMedicalHistory);

module.exports = router;
