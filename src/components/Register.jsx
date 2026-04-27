import React, { useState } from 'react';
import StepOne from './StepOne';
import StepTwo from './StepTwo';
import myLogo from '../assets/mitu-bw.svg';
import './Register.css';

const Register = () => {
  const [step, setStep] = useState(1);
  const [role, setRole] = useState('mahasiswa');

  return (
    <div className="register-container">
      <div className="register-card">
        {/* Sisi Kiri - Sidebar Tetap Sama */}
        <div className="sidebar">
          <div className="logo-section">
            <div>
            <img src={myLogo} alt="Logo" className='logo-img' />
          </div>
          </div>
          
          <div className="sidebar-content">
            <h1>Daftar Akun Baru</h1>
            <p>Buat akun untuk mengakses portal akademik Layar Tancap.</p>
          </div>

          <div className="sidebar-footer">
            <div className={`mini-card ${role === 'mahasiswa' ? 'active' : ''}`}>
               <span>🎓 Mahasiswa</span>
               <small>@student.telkomuniversity.ac.id</small>
            </div>
            <div className={`mini-card ${role === 'dosen' ? 'active' : ''}`}>
               <span>👨‍🏫 Dosen</span>
               <small>@telkomuniversity.ac.id</small>
            </div>
          </div>
        </div>

        {/* Sisi Kanan - Konten Berubah Tergantung Step */}
        <div className="form-section">
          {step === 1 ? (
            <StepOne 
              setStep={setStep} 
              role={role} 
              setRole={setRole} 
            />
          ) : (
            <StepTwo 
              setStep={setStep} 
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default Register;