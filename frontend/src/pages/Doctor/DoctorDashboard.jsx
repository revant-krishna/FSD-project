import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import axios from '../../utils/axios';
import { HeartPulse, Calendar, Activity, LogOut, CheckCircle, XCircle, Clock, FileText } from 'lucide-react';

const DoctorDashboard = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('appointments');
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Medical Record Form
  const [selectedPatientId, setSelectedPatientId] = useState(null);
  const [selectedAppointmentId, setSelectedAppointmentId] = useState(null);
  const [diagnosis, setDiagnosis] = useState('');
  const [prescription, setPrescription] = useState('');
  const [notes, setNotes] = useState('');
  const [recordMsg, setRecordMsg] = useState('');

  const fetchAppointments = async () => {
    setLoading(true);
    try {
      const res = await axios.get('/doctor/appointments');
      setAppointments(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const handleUpdateStatus = async (id, status) => {
    try {
      await axios.put(`/doctor/appointments/${id}`, { status });
      fetchAppointments();
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateRecord = async (e) => {
    e.preventDefault();
    setRecordMsg('');
    try {
      await axios.post('/doctor/medical-records', {
        patient_id: selectedPatientId,
        appointment_id: selectedAppointmentId,
        diagnosis,
        prescription,
        notes
      });
      setRecordMsg('Medical record saved securely!');
      setDiagnosis('');
      setPrescription('');
      setNotes('');
      // Switch back to appointments after 2s
      setTimeout(() => {
        setActiveTab('appointments');
        setRecordMsg('');
      }, 2000);
    } catch (err) {
      setRecordMsg('Failed to create record.');
    }
  };

  return (
    <div className="dashboard-layout fade-in">
      <aside className="dashboard-sidebar">
        <div className="sidebar-brand">
          <HeartPulse size={24} /> SmartCare
        </div>
        <div className="sidebar-nav">
          <button className={`sidebar-link w-100 ${activeTab === 'appointments' ? 'active' : ''}`} style={{ width: '100%', border: 'none', background: activeTab === 'appointments' ? '' : 'transparent', textAlign: 'left' }} onClick={() => setActiveTab('appointments')}>
            <Calendar size={18} /> Daily Schedule
          </button>
          <button className={`sidebar-link w-100 ${activeTab === 'records' ? 'active' : ''}`} style={{ width: '100%', border: 'none', background: activeTab === 'records' ? '' : 'transparent', textAlign: 'left' }} onClick={() => setActiveTab('records')}>
            <Activity size={18} /> Write Record
          </button>
        </div>
        <div style={{ padding: '16px', borderTop: '1px solid var(--border-color)' }}>
          <div style={{ marginBottom: '12px', fontSize: '0.9rem', fontWeight: 600 }}>Dr. {user.name}</div>
          <button className="btn btn-secondary" style={{ width: '100%', justifyContent: 'flex-start' }} onClick={logout}>
            <LogOut size={16} /> Logout
          </button>
        </div>
      </aside>

      <main className="dashboard-main">
        <header style={{ marginBottom: '32px' }}>
          <h2>Hello, Dr. {user.name}</h2>
          <p>Here are your appointments and tasks for today.</p>
        </header>

        {loading ? (
          <div className="flex-center" style={{ height: '50vh' }}><div className="loader"></div></div>
        ) : (
          <>
            {activeTab === 'appointments' && (
              <div className="card">
                <h3>Appointment Requests</h3>
                <div style={{ marginTop: '20px' }}>
                  {appointments.length === 0 ? <p>No scheduled appointments.</p> : appointments.map(app => (
                    <div key={app.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', borderBottom: '1px solid var(--border-color)' }}>
                      <div>
                        <div style={{ fontWeight: 600 }}>{app.patient_name}</div>
                        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', gap: '12px', marginTop: '4px' }}>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Calendar size={14} /> {new Date(app.date).toLocaleDateString()}</span>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={14} /> {app.time}</span>
                          <span style={{ color: 'var(--primary-color)' }}>Phone: {app.patient_phone}</span>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        {app.status === 'pending' ? (
                          <>
                            <button className="btn" style={{ background: '#D1FAE5', color: '#065F46' }} onClick={() => handleUpdateStatus(app.id, 'approved')}>Approve</button>
                            <button className="btn" style={{ background: '#FEE2E2', color: '#991B1B' }} onClick={() => handleUpdateStatus(app.id, 'rejected')}>Reject</button>
                          </>
                        ) : (
                          <span className={`badge ${app.status === 'approved' ? 'badge-success' : 'badge-danger'}`}>{app.status.toUpperCase()}</span>
                        )}
                        {app.status === 'approved' && (
                          <button className="btn btn-primary" onClick={() => { setActiveTab('records'); setSelectedPatientId(app.patient_id); setSelectedAppointmentId(app.id); }}>
                            <FileText size={16} /> Add Record
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'records' && (
              <div className="card" style={{ maxWidth: '700px' }}>
                <h3>Add Medical Record</h3>
                <p style={{ fontSize: '0.9rem' }}>Fill findings for Patient ID: {selectedPatientId || 'Not Selected'}</p>
                {recordMsg && <div className={`badge ${recordMsg.includes('securely') ? 'badge-success' : 'badge-danger'}`} style={{ display: 'block', padding: '12px', margin: '20px 0', textAlign: 'center' }}>{recordMsg}</div>}
                
                <form onSubmit={handleCreateRecord} style={{ marginTop: '20px' }}>
                  <div className="form-group">
                    <label className="form-label">Diagnosis</label>
                    <textarea className="form-textarea" rows="2" value={diagnosis} onChange={(e) => setDiagnosis(e.target.value)} required></textarea>
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label">Prescription</label>
                    <textarea className="form-textarea" rows="2" value={prescription} onChange={(e) => setPrescription(e.target.value)} placeholder="Rx..." required></textarea>
                  </div>
                  
                  <div className="form-group">
                    <label className="form-label">Additional Notes</label>
                    <textarea className="form-textarea" rows="3" value={notes} onChange={(e) => setNotes(e.target.value)}></textarea>
                  </div>
                  
                  <button type="submit" className="btn btn-primary" style={{ marginTop: '16px', width: '100%' }} disabled={!selectedPatientId}>
                    Save Medical Record
                  </button>
                  {!selectedPatientId && <p style={{ color: 'var(--error)', fontSize: '0.85rem', marginTop: '8px', textAlign: 'center' }}>Please select a patient from your approved appointments first.</p>}
                </form>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default DoctorDashboard;
