const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/db');

const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

exports.register = async (req, res) => {
  const { name, email, password, role, ...additionalData } = req.body;

  try {
    // 1. Check if user exists
    const userExists = await db.query('SELECT * FROM users WHERE email = $1', [email]);
    if (userExists.rows.length > 0) {
      return res.status(400).json({ error: 'User already exists' });
    }

    // 2. Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 3. Begin transaction
    const client = await db.pool.connect();
    try {
      await client.query('BEGIN');
      
      const userRes = await client.query(
        'INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING id, name, email, role',
        [name, email, hashedPassword, role]
      );
      
      const newUser = userRes.rows[0];

      if (role === 'patient') {
        await client.query(
          'INSERT INTO patients (user_id, phone, dob, gender) VALUES ($1, $2, $3, $4)',
          [newUser.id, additionalData.phone, additionalData.dob, additionalData.gender]
        );
      } else if (role === 'doctor') {
        await client.query(
          'INSERT INTO doctors (user_id, specialization, experience_years, phone) VALUES ($1, $2, $3, $4)',
          [newUser.id, additionalData.specialization, additionalData.experience_years, additionalData.phone]
        );
      }

      await client.query('COMMIT');
      
      res.status(201).json({
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        token: generateToken(newUser.id, newUser.role)
      });
    } catch (e) {
      await client.query('ROLLBACK');
      throw e;
    } finally {
      client.release();
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const result = await db.query('SELECT * FROM users WHERE email = $1', [email]);
    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const user = result.rows[0];
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Fetch related id from patients or doctors tables to be used by frontend easily
    let specificData = null;
    if (user.role === 'patient') {
      const pRes = await db.query('SELECT id as patient_id FROM patients WHERE user_id = $1', [user.id]);
      if(pRes.rows.length) specificData = pRes.rows[0];
    } else if (user.role === 'doctor') {
      const dRes = await db.query('SELECT id as doctor_id FROM doctors WHERE user_id = $1', [user.id]);
      if(dRes.rows.length) specificData = dRes.rows[0];
    }

    res.json({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      ...specificData,
      token: generateToken(user.id, user.role)
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};
