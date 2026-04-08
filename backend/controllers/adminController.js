const db = require('../config/db');

exports.getUsers = async (req, res) => {
  try {
    const result = await db.query('SELECT id, name, email, role, created_at FROM users ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.getAppointments = async (req, res) => {
  try {
    const query = `
      SELECT a.id, a.date, a.time, a.status, 
             u1.name as patient_name, u2.name as doctor_name
      FROM appointments a
      JOIN patients p ON a.patient_id = p.id
      JOIN users u1 ON p.user_id = u1.id
      JOIN doctors d ON a.doctor_id = d.id
      JOIN users u2 ON d.user_id = u2.id
      ORDER BY a.date DESC, a.time DESC
    `;
    const result = await db.query(query);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};
exports.getMedicalRecords = async (req, res) => {
  try {
    const query = `
      SELECT m.id, m.diagnosis, m.prescription, m.notes, m.created_at,
             u1.name as patient_name, u2.name as doctor_name
      FROM medical_records m
      JOIN patients p ON m.patient_id = p.id
      JOIN users u1 ON p.user_id = u1.id
      JOIN doctors d ON m.doctor_id = d.id
      JOIN users u2 ON d.user_id = u2.id
      ORDER BY m.created_at DESC
    `;
    const result = await db.query(query);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};


exports.getStats = async (req, res) => {
  try {
    const patientsCount = await db.query('SELECT COUNT(*) FROM patients');
    const doctorsCount = await db.query('SELECT COUNT(*) FROM doctors');
    const appointmentsCount = await db.query('SELECT COUNT(*) FROM appointments');
    const pendingAppointments = await db.query("SELECT COUNT(*) FROM appointments WHERE status = 'pending'");

    res.json({
      patients: parseInt(patientsCount.rows[0].count),
      doctors: parseInt(doctorsCount.rows[0].count),
      totalAppointments: parseInt(appointmentsCount.rows[0].count),
      pendingAppointments: parseInt(pendingAppointments.rows[0].count)
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};
