import { useState } from 'react';
import MeshDriftBackground from './MeshDriftBackground';
import { buildWhatsAppUrl } from '../data/travelData';

const SERVICE_OPTIONS = ['Travel Door-to-Door', 'Carter Drop', 'Kirim Paket'];

function getTodayDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export default function BookingFormSection() {
  const [step, setStep] = useState(1);
  const [errorMsg, setErrorMsg] = useState('');
  const [formData, setFormData] = useState({
    namaPemesan: '',
    layanan: '',
    alamatJemput: '',
    alamatTujuan: '',
    hariPenjemputan: '',
    jamPenjemputan: '',
    jumlahPenumpang: '',
  });

  const todayMin = getTodayDateString();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const handleNext = (e) => {
    e.preventDefault();
    if (
      !formData.namaPemesan.trim() ||
      !formData.layanan ||
      !formData.alamatJemput.trim() ||
      !formData.alamatTujuan.trim()
    ) {
      setErrorMsg('Mohon lengkapi semua data pada Langkah 1 terlebih dahulu.');
      return;
    }
    setErrorMsg('');
    setStep(2);
  };

  const handleBack = () => {
    setErrorMsg('');
    setStep(1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const penumpangCount = Number(formData.jumlahPenumpang);

    if (
      !formData.hariPenjemputan ||
      !formData.jamPenjemputan ||
      !formData.jumlahPenumpang ||
      Number.isNaN(penumpangCount) ||
      penumpangCount < 1
    ) {
      setErrorMsg('Mohon lengkapi Hari, Jam, dan Jumlah Penumpang (minimal 1).');
      return;
    }

    setErrorMsg('');
    const message = [
      'Halo Admin JBTRANS Travel, saya ingin melakukan pemesanan travel:',
      '',
      `*Nama Pemesan:* ${formData.namaPemesan.trim()}`,
      `*Jenis Layanan:* ${formData.layanan}`,
      `*Alamat Penjemputan:* ${formData.alamatJemput.trim()}`,
      `*Alamat Tujuan:* ${formData.alamatTujuan.trim()}`,
      `*Hari Penjemputan:* ${formData.hariPenjemputan}`,
      `*Jam Penjemputan:* ${formData.jamPenjemputan}`,
      `*Jumlah Penumpang:* ${penumpangCount} orang`,
    ].join('\n');

    const waUrl = buildWhatsAppUrl(message);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="pesan-travel" className="section booking-section overflow-hidden bg-[#03120E]">
      <MeshDriftBackground />
      <div className="route-destinations-scrim" aria-hidden="true" />
      <div className="container relative z-[1]">
        <div className="section-header">
          <h2 className="section-title">Form Pemesanan Travel</h2>
          <p className="section-desc">
            Isi data penjemputan dalam 2 langkah mudah, lalu langsung terhubung ke WhatsApp admin
            kami untuk konfirmasi jadwal.
          </p>
        </div>

        {/* Card Form 2-Step (Form Only) */}
        <div className="booking-card">
            {/* Step Indicator */}
            <div className="booking-steps" aria-label="Progres pengisian form">
              <div className="booking-step-item">
                <span
                  className={`booking-step-circle ${
                    step === 1
                      ? 'booking-step-circle--active'
                      : 'booking-step-circle--done'
                  }`}
                >
                  1
                </span>
                <span className="booking-step-label">Data &amp; Alamat</span>
              </div>

              <div
                className={`booking-step-line ${
                  step === 2 ? 'booking-step-line--done' : ''
                }`}
                aria-hidden="true"
              />

              <div className="booking-step-item">
                <span
                  className={`booking-step-circle ${
                    step === 2 ? 'booking-step-circle--active' : ''
                  }`}
                >
                  2
                </span>
                <span className="booking-step-label">Jadwal &amp; Kursi</span>
              </div>
            </div>

            {errorMsg && (
              <div className="booking-error" role="alert">
                {errorMsg}
              </div>
            )}

            {step === 1 ? (
              <form onSubmit={handleNext} className="booking-form" noValidate>
                <div className="booking-field">
                  <label htmlFor="namaPemesan" className="booking-label">
                    Nama Pemesan
                  </label>
                  <input
                    id="namaPemesan"
                    name="namaPemesan"
                    type="text"
                    className="booking-input"
                    placeholder="Nama Pemesan"
                    value={formData.namaPemesan}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="booking-field">
                  <label htmlFor="layanan" className="booking-label">
                    Pilih Layanan
                  </label>
                  <select
                    id="layanan"
                    name="layanan"
                    className="booking-input booking-select"
                    value={formData.layanan}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Pilih Jenis Layanan</option>
                    {SERVICE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="booking-field">
                  <label htmlFor="alamatJemput" className="booking-label">
                    Alamat Penjemputan
                  </label>
                  <input
                    id="alamatJemput"
                    name="alamatJemput"
                    type="text"
                    className="booking-input"
                    placeholder="Alamat Penjemputan"
                    value={formData.alamatJemput}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="booking-field">
                  <label htmlFor="alamatTujuan" className="booking-label">
                    Alamat Tujuan
                  </label>
                  <input
                    id="alamatTujuan"
                    name="alamatTujuan"
                    type="text"
                    className="booking-input"
                    placeholder="Alamat Tujuan"
                    value={formData.alamatTujuan}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button type="submit" className="booking-btn booking-btn--amber booking-btn--full">
                  Selanjutnya
                </button>
              </form>
            ) : (
              <form onSubmit={handleSubmit} className="booking-form" noValidate>
                <div className="booking-field">
                  <label htmlFor="hariPenjemputan" className="booking-label">
                    Hari Penjemputan
                  </label>
                  <input
                    id="hariPenjemputan"
                    name="hariPenjemputan"
                    type="date"
                    min={todayMin}
                    className="booking-input"
                    value={formData.hariPenjemputan}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="booking-field">
                  <label htmlFor="jamPenjemputan" className="booking-label">
                    Jam Penjemputan
                  </label>
                  <input
                    id="jamPenjemputan"
                    name="jamPenjemputan"
                    type="time"
                    className="booking-input"
                    value={formData.jamPenjemputan}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="booking-field">
                  <label htmlFor="jumlahPenumpang" className="booking-label">
                    Jumlah Penumpang
                  </label>
                  <input
                    id="jumlahPenumpang"
                    name="jumlahPenumpang"
                    type="number"
                    min="1"
                    className="booking-input"
                    placeholder="Contoh: 2"
                    value={formData.jumlahPenumpang}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="booking-actions-row">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="booking-btn booking-btn--white"
                  >
                    Kembali
                  </button>
                  <button type="submit" className="booking-btn booking-btn--amber">
                    Pesan
                  </button>
                </div>
              </form>
            )}
          </div>
      </div>
    </section>
  );
}
