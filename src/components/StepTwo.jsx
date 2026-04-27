
import React from 'react';

const StepTwo = ({ setStep }) => {
  return (
    <div className="fade-in">
      <div className="step-indicator">
        <span className="step-label">Langkah 2 dari 2</span>
      </div>

      <button className="btn-back" onClick={() => setStep(1)}>
        ← Kembali
      </button>

      <h3>Lengkapi Data Diri</h3>
      <p className="instruction">Masukkan informasi akademik Anda.</p>
      
      <div className="input-group">
        <input type="text" placeholder="Nama Lengkap" />
        <input type="email" placeholder="Email Institusi" />
        <input type="text" placeholder="NIM" />
        <input type="text" placeholder="Username" />
        <input type="password" placeholder="Password" />
      </div>
      
      <button className="btn-continue">Daftar Sekarang</button>
    </div>
  );
};

export default StepTwo;