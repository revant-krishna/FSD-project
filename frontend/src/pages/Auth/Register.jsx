import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Navbar from '../../components/Navbar';
import { HeartPulse, Mail, Lock, User, Phone, Calendar, Briefcase } from 'lucide-react';

const Register = () => {
  const [role, setRole] = useState('patient');
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', phone: '', dob: '', gender: 'Male', specialization: '', experience_years: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const dataToSubmit = { ...formData, role };
      const user = await register(dataToSubmit);
      navigate(`/${user.role}-dashboard`);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="flex-center fade-in" style={{ minHeight: 'calc(100vh - 80px)', padding: '40px 20px' }}>
        <div className="card glass-panel" style={{ width: '100%', maxWidth: '600px', padding: '32px' }}>
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <HeartPulse size={40} color="var(--primary-color)" style={{ marginBottom: '16px' }} />
            <h2 style={{ fontSize: '1.75rem' }}>Create an Account</h2>
          </div>
          
          <div style={{ display: 'flex', gap: '8px', marginBottom: '24px', background: '#F3F4F6', padding: '4px', borderRadius: '8px' }}>
            <button className={`btn ${role === 'patient' ? 'btn-primary' : ''}`} style={{ flex: 1, background: role !== 'patient' ? 'transparent' : '', color: role !== 'patient' ? 'var(--text-muted)' : '', boxShadow: 'none' }} onClick={() => setRole('patient')} type="button">Patient</button>
            <button className={`btn ${role === 'doctor' ? 'btn-primary' : ''}`} style={{ flex: 1, background: role !== 'doctor' ? 'transparent' : '', color: role !== 'doctor' ? 'var(--text-muted)' : '', boxShadow: 'none' }} onClick={() => setRole('doctor')} type="button">Doctor</button>
            <button className={`btn ${role === 'admin' ? 'btn-primary' : ''}`} style={{ flex: 1, background: role !== 'admin' ? 'transparent' : '', color: role !== 'admin' ? 'var(--text-muted)' : '', boxShadow: 'none' }} onClick={() => setRole('admin')} type="button">Admin</button>
          </div>

          {error && <div className="badge badge-danger" style={{ display: 'block', padding: '12px', marginBottom: '20px', textAlign: 'center' }}>{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-2">
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <div style={{ position: 'relative' }}>
                  <User size={18} style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--text-muted)' }} />
                  <input type="text" name="name" className="form-input" style={{ paddingLeft: '40px' }} placeholder="John Doe" onChange={handleChange} required />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Email Address</label>
                <div style={{ position: 'relative' }}>
                  <Mail size={18} style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--text-muted)' }} />
                  <input type="email" name="email" className="form-input" style={{ paddingLeft: '40px' }} placeholder="john@example.com" onChange={handleChange} required />
                </div>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div style={{ position: 'relative' }}>
                <Lock size={18} style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--text-muted)' }} />
                <input type="password" name="password" className="form-input" style={{ paddingLeft: '40px' }} placeholder="••••••••" onChange={handleChange} required />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <div style={{ position: 'relative' }}>
                <Phone size={18} style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--text-muted)' }} />
                <input type="text" name="phone" className="form-input" style={{ paddingLeft: '40px' }} placeholder="+1 234 567 890" onChange={handleChange} required />
              </div>
            </div>

            {role === 'patient' && (
              <div className="grid grid-cols-2">
                <div className="form-group">
                  <label className="form-label">Date of Birth</label>
                  <div style={{ position: 'relative' }}>
                    <Calendar size={18} style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--text-muted)' }} />
                    <input type="date" name="dob" className="form-input" style={{ paddingLeft: '40px' }} onChange={handleChange} required />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Gender</label>
                  <select name="gender" className="form-select" onChange={handleChange}>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
            )}

            {role === 'doctor' && (
              <div className="grid grid-cols-2">
                <div className="form-group">
                  <label className="form-label">Specialization</label>
                  <div style={{ position: 'relative' }}>
                    <Briefcase size={18} style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--text-muted)' }} />
                    <input type="text" name="specialization" className="form-input" style={{ paddingLeft: '40px' }} placeholder="Cardiologist" onChange={handleChange} required />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Years of Experience</label>
                  <input type="number" name="experience_years" className="form-input" placeholder="5" onChange={handleChange} required />
                </div>
              </div>
            )}

            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '16px', padding: '12px' }} disabled={loading}>
              {loading ? <div className="loader" style={{ width: '16px', height: '16px', borderTopColor: 'white' }}></div> : 'Create Account'}
            </button>
            
            <p style={{ textAlign: 'center', marginTop: '24px', fontSize: '0.9rem' }}>
              Already have an account? <Link to="/login" style={{ color: 'var(--primary-color)', fontWeight: 600, textDecoration: 'none' }}>Login</Link>
            </p>
          </form>
        </div>
      </div>
    </>
  );
};

export default Register;
