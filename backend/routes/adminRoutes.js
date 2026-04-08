const express = require('express');
const router = express.Router();
const { getUsers, getAppointments, getStats, getMedicalRecords } = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect);
router.use(authorize('admin'));

router.get('/users', getUsers);
router.get('/appointments', getAppointments);
router.get('/stats', getStats);
router.get('/medical-records', getMedicalRecords);

module.exports = router;
