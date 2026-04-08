import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { HeartPulse, Calendar, Shield, Activity } from 'lucide-react';

const LandingPage = () => {
  return (
    <>
      <Navbar />
      <div className="container fade-in" style={{ padding: '80px 20px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '3rem', color: 'var(--primary-color)', marginBottom: '20px' }}>
          Modern Healthcare at Your Fingertips
        </h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto 40px' }}>
          SmartCare provides seamless appointment scheduling and secure medical history management for patients and doctors.
        </p>
        
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', marginBottom: '80px' }}>
          <Link to="/register" className="btn btn-primary" style={{ padding: '12px 24px', fontSize: '1.1rem' }}>
            Get Started
          </Link>
          <Link to="/login" className="btn btn-secondary" style={{ padding: '12px 24px', fontSize: '1.1rem' }}>
            Login to Account
          </Link>
        </div>

        <div className="grid grid-cols-3">
          <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            <div style={{ background: '#EEF2FF', padding: '16px', borderRadius: '50%', marginBottom: '16px', color: 'var(--primary-color)' }}>
              <Calendar size={32} />
            </div>
            <h3>Easy Scheduling</h3>
            <p>Book and manage appointments without any conflict.</p>
          </div>
          <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            <div style={{ background: '#ECFDF5', padding: '16px', borderRadius: '50%', marginBottom: '16px', color: 'var(--success)' }}>
              <Shield size={32} />
            </div>
            <h3>Secure Records</h3>
            <p>Your medical history is protected with top-tier security.</p>
          </div>
          <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            <div style={{ background: '#FFFBEB', padding: '16px', borderRadius: '50%', marginBottom: '16px', color: 'var(--warning)' }}>
              <Activity size={32} />
            </div>
            <h3>Real-time Updates</h3>
            <p>Role-based dashboards tailored for your specific needs.</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default LandingPage;
