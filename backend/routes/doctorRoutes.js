const express = require('express');
const router = express.Router();
const { getAppointments, updateAppointmentStatus, getPatientHistory, addMedicalRecord } = require('../controllers/doctorController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect);
router.use(authorize('doctor'));

router.get('/appointments', getAppointments);
router.put('/appointments/:id', updateAppointmentStatus);
router.get('/patients/:patientId/history', getPatientHistory);
router.post('/medical-records', addMedicalRecord);

module.exports = router;
