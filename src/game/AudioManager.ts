// ==================================================
// 1. CLASS AUDIOMANAGER
// ==================================================

// Class AudioManager digunakan untuk mengatur suara dalam game.
// Class ini menggunakan Web Audio API untuk membuat efek suara
// tanpa membutuhkan file audio MP3.
export class AudioManager {

  // Menyimpan objek AudioContext.
  // Nilai awal null karena audio belum dibuat.
  // AudioContext digunakan untuk memproses dan menghasilkan suara.
  private context: AudioContext | null = null;

  // Menyimpan status suara, apakah aktif atau mati.
  // boolean memiliki dua nilai, yaitu true dan false.
  private enabled: boolean;


  // ==================================================
  // 2. CONSTRUCTOR
  // ==================================================

  // Constructor dijalankan ketika objek AudioManager dibuat.
  // Parameter enabled digunakan untuk menerima status suara.
  constructor(enabled: boolean) {
    this.enabled = enabled;
  }


  // ==================================================
  // 3. FUNCTION SETENABLED
  // ==================================================

  // Digunakan untuk mengubah status suara.
  // true berarti suara aktif, false berarti suara mati.
  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }


  // ==================================================
  // 4. FUNCTION PLAYCATCH
  // ==================================================

  // Function ini digunakan untuk menghasilkan efek suara
  // ketika pemain berhasil menangkap buah.
  playCatch(): void {

    // Jika suara sedang mati, hentikan function.
    // return digunakan agar kode di bawahnya tidak dijalankan.
    if (!this.enabled) return;

    try {

      // Membuat AudioContext jika sebelumnya belum tersedia.
      // Operator ??= hanya memberikan nilai jika context masih null.
      this.context ??= new AudioContext();

      // Mengecek apakah AudioContext sedang dalam kondisi suspended.
      // Jika iya, jalankan kembali AudioContext.
      if (this.context.state === "suspended") {
        void this.context.resume();
      }

      // Membuat oscillator untuk menghasilkan gelombang suara.
      const oscillator = this.context.createOscillator();

      // Membuat gain untuk mengatur volume suara.
      const gain = this.context.createGain();

      // Mengambil waktu audio saat ini agar suara dapat dijadwalkan.
      const now = this.context.currentTime;


      // ==================================================
      // 5. MENGATUR KARAKTERISTIK SUARA
      // ==================================================

      // Menggunakan gelombang sine agar suara terdengar halus.
      oscillator.type = "sine";

      // Mengatur frekuensi awal suara sebesar 620 Hz.
      oscillator.frequency.setValueAtTime(620, now);

      // Menaikkan frekuensi suara menjadi 920 Hz
      // dalam waktu 0,09 detik agar terdengar seperti efek menangkap buah.
      oscillator.frequency.exponentialRampToValueAtTime(920, now + 0.09);

      // Mengatur volume awal suara sebesar 0.12.
      gain.gain.setValueAtTime(0.12, now);

      // Menurunkan volume hingga hampir tidak terdengar
      // dalam waktu 0,16 detik agar suara berakhir secara halus.
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);


      // ==================================================
      // 6. MENGHUBUNGKAN AUDIO
      // ==================================================

      // Menghubungkan oscillator ke gain.
      // Artinya suara yang dihasilkan oscillator
      // akan melewati pengatur volume terlebih dahulu.
      oscillator.connect(gain);

      // Menghubungkan gain ke speaker atau output audio browser.
      gain.connect(this.context.destination);


      // ==================================================
      // 7. MENJALANKAN DAN MENGHENTIKAN SUARA
      // ==================================================

      // Memulai suara pada waktu sekarang.
      oscillator.start(now);

      // Menghentikan suara setelah 0,17 detik.
      oscillator.stop(now + 0.17);

    } catch {

      // Jika browser tidak mendukung audio atau terjadi kesalahan,
      // game tetap bisa dimainkan tanpa efek suara.
    }
  }
}