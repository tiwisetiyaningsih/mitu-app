import { useEffect, useState } from "react";
import logomitu from "../assets/logo-mitu.svg"
import "../components/Login.css";

// ─── Data ────────────────────────────────────────────────────────────────────

const roles = [
    {
        id: "mahasiswa",
        label: "Mahasiswa",
        icon: "🎓",
        desc: "Lihat, cari, dan simpan kegiatan kampus serta cek bentrok jadwal.",
    },
    {
        id: "ukm",
        label: "UKM",
        icon: "🎭",
        desc: "Kelola dan publikasikan kegiatan kampus dengan mudah.",
    },
    {
        id: "admin",
        label: "Admin",
        icon: "🧑‍💻",
        desc: "Verifikasi dan kelola informasi kegiatan serta pengguna sistem.",
    },
];


// ─── Sub-components ──────────────────────────────────────────────────────────

function StepIndicator({ step }) {
    return (
        <div className="step-indicator">
            {[1, 2, 3].map((n) => (
                <div key={n} className={`step-dot${step >= n ? " active" : ""}`} />
            ))}
        </div>
    );
}

function LeftPanel() {
    return (
        <div className="left">
            <div className="left-blob blob-a" />
            <div className="left-blob blob-b" />
            <div className="ticket ticket-1" />
            <div className="ticket ticket-2" />

            <div className="brand">
                <img src={logomitu} alt="Mitu Logo" className="brand-icon" />
                <span className="brand-name">My Information Telkom University</span>
            </div>

            <div className="left-body">
                <div className="welcome-label">Platform Akademik</div>
                <div className="welcome-title">
                    Selamat
                    <br />
                    Datang
                    <br />
                    Kembali
                </div>
                <div className="welcome-sub">
                    Masuk ke platform MITU untuk mendapatkan informasi kegiatan kampus secara terpusat dan terorganisir.
                </div>
            </div>

            <div className="filmstrip">
                <div className="filmstrip-row">
                    {[0, 1, 2, 3, 4].map((i) => (
                        <div key={i} className="fs-rect" />
                    ))}
                </div>
                <div className="filmstrip-row">
                    {[0, 1, 2, 3, 4].map((i) => (
                        <div key={i} className="fs-rect" />
                    ))}
                </div>
            </div>
        </div>
    );
}

function Step1({ selectedRole, onSelect, onNext }) {
    return (
        <div>
            <div className="form-title">Login sebagai?</div>
            <div className="form-subtitle">
                Pilih peran Anda untuk melanjutkan masuk ke sistem.
            </div>

            <div className="role-grid">
                {roles.map((r) => (
                    <div
                        key={r.id}
                        className={`role-card${selectedRole === r.id ? " selected" : ""}`}
                        onClick={() => onSelect(r.id)}
                    >
                        <div className="role-icon-wrap">{r.icon}</div>
                        <div className="role-info">
                            <div className="role-label">{r.label}</div>
                            <div className="role-desc">{r.desc}</div>
                        </div>
                        <div className="role-check">
                            <svg
                                className="check-svg"
                                width="12"
                                height="10"
                                viewBox="0 0 12 10"
                                fill="none"
                            >
                                <path
                                    d="M1 5l3.5 3.5L11 1"
                                    stroke="white"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </div>
                    </div>
                ))}
            </div>

            <button
                className="btn-primary"
                disabled={!selectedRole}
                onClick={onNext}
            >
                Lanjutkan →
            </button>
        </div>
    );
}

function Step2({
    activeRole,
    credentials,
    setCredentials,
    rememberMe,
    setRememberMe,
    loading,
    onLogin,
    onBack,
}) {
    const canSubmit =
        credentials.username.trim() && credentials.password.trim();

    const handleKeyUp = (e) => {
        if (e.key === "Enter" && canSubmit && !loading) onLogin();
    };

    return (
        <div>
            <div className="form-title">Masuk</div>
            <div className="form-subtitle">
                Login sebagai <strong>{activeRole.label}</strong> 
            </div>

            <div className="field-group">
                <div className="field">
                    <label>Username</label>
                    <input
                        type="text"
                        placeholder="Masukkan username"
                        value={credentials.username}
                        onChange={(e) =>
                            setCredentials((c) => ({ ...c, username: e.target.value }))
                        }
                        onKeyUp={handleKeyUp}
                    />
                </div>
                <div className="field">
                    <label>Password</label>
                    <input
                        type="password"
                        placeholder="Masukkan password"
                        value={credentials.password}
                        onChange={(e) =>
                            setCredentials((c) => ({ ...c, password: e.target.value }))
                        }
                        onKeyUp={handleKeyUp}
                    />
                </div>
            </div>

            <div className="field-row">
                <label className="remember">
                    <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                    />{" "}
                    Ingat saya
                </label>
                <a href="#" className="forgot">
                    Lupa password?
                </a>
            </div>

            <button
                className="btn-primary"
                onClick={onLogin}
                disabled={loading || !canSubmit}
            >
                {loading ? (
                    <>
                        <span className="spinner" />
                        Memproses...
                    </>
                ) : (
                    "Masuk ke Sistem"
                )}
            </button>

            <button className="btn-back" onClick={onBack}>
                ← Ganti peran
            </button>

            <div className="divider">
                <div className="divider-line" />
                <span className="divider-text">atau</span>
                <div className="divider-line" />
            </div>

            <div className="register-link">
                Belum punya akun? <a href="/register">Daftar sekarang</a>
            </div>
        </div>
    );
}

function Step3({ activeRole, onReset }) {
    return (
        <div>
            <div className="success-wrap">
                <div className="success-ring">✓</div>
                <div className="success-title">Berhasil Masuk!</div>
                <div className="role-badge">
                    {activeRole.icon} {activeRole.label}
                </div>
                <div className="success-sub">
                    Anda berhasil login. Mengalihkan ke dashboard...
                </div>
                <button
                    className="btn-primary"
                    style={{ maxWidth: "200px", marginTop: "8px" }}
                    onClick={onReset}
                >
                    Kembali ke Login
                </button>
            </div>
        </div>
    );
}

// ─── Main Component ──────────────────────────────────────────────────────────

export default function LayarTancapLogin() {
    const [step, setStep] = useState(1);
    const [selectedRole, setSelectedRole] = useState("");
    const [loading, setLoading] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const [credentials, setCredentials] = useState({ username: "", password: "" });

    useEffect(() => {
        document.body.classList.add("login-body");

        return () => {
            document.body.classList.remove("login-body");
        };
    }, []);
    
    const activeRole =
        roles.find((r) => r.id === selectedRole) || roles[0];

    function doLogin() {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setStep(3);
        }, 1600);
    }

    function reset() {
        setStep(1);
        setSelectedRole("");
        setCredentials({ username: "", password: "" });
    }

    return (
        <>

            <div className="bg-deco">
                <div className="bg-circle bg-circle-1" />
                <div className="bg-circle bg-circle-2" />
                <div className="bg-circle bg-circle-3" />
                <div className="bg-line bg-line-1" />
                <div className="bg-line bg-line-2" />
            </div>

            <div className="card">
                <LeftPanel />

                <div className="right">
                    <StepIndicator step={step} />

                    {step === 1 && (
                        <Step1
                            selectedRole={selectedRole}
                            onSelect={setSelectedRole}
                            onNext={() => setStep(2)}
                        />
                    )}

                    {step === 2 && (
                        <Step2
                            activeRole={activeRole}
                            credentials={credentials}
                            setCredentials={setCredentials}
                            rememberMe={rememberMe}
                            setRememberMe={setRememberMe}
                            loading={loading}
                            onLogin={doLogin}
                            onBack={() => setStep(1)}
                        />
                    )}

                    {step === 3 && (
                        <Step3 activeRole={activeRole} onReset={reset} />
                    )}
                </div>
            </div>
        </>
    );
}
