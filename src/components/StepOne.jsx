

import React from 'react';

const StepOne = ({ setStep, role, setRole }) => {
  return (
    <div className="fade-in">
      <div className="step-indicator">
        <span className="step-label">Langkah 1 dari 2</span>
      </div>
      
      <h3>Daftar sebagai?</h3>
      <p className="instruction">Pilih peran Anda untuk menyesuaikan layanan.</p>
      
      <div className="role-selection">
        <div 
          className={`role-box ${role === 'mahasiswa' ? 'selected' : ''}`}
          onClick={() => setRole('mahasiswa')}
        >
          <span className="role-icon">🎓</span>
          <span className="role-name">Mahasiswa</span>
        </div>
        <div 
          className={`role-box ${role === 'dosen' ? 'selected' : ''}`}
          onClick={() => setRole('dosen')}
        >
          <span className="role-icon">👨‍🏫</span>
          <span className="role-name">Dosen</span>
        </div>
      </div>

      <button className="btn-continue" onClick={() => setStep(2)}>
        Lanjutkan →
      </button>

      <p className="login-prompt">
        Sudah punya akun? <a href="/">Masuk sekarang</a>
      </p>
    </div>
  );
};

export default StepOne;