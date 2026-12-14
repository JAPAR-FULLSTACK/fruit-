// ==================================================
// 1. INTERFACE LEADERBOARD
// ==================================================

// Interface digunakan untuk menentukan bentuk data leaderboard.
// Setiap data pemain harus memiliki nama berupa string
// dan skor berupa number.
export interface LeaderboardEntry {
  name: string;
  score: number;
}


// ==================================================
// 2. INTERFACE PENGATURAN APLIKASI
// ==================================================

// Menentukan bentuk data pengaturan aplikasi.
// soundEnabled bertipe boolean, yaitu true atau false.
export interface AppSettings {
  soundEnabled: boolean;
}


// ==================================================
// 3. KEY UNTUK LOCAL STORAGE
// ==================================================

// Konstanta untuk menentukan nama tempat penyimpanan leaderboard.
const LEADERBOARD_KEY = "panen-fruit-catcher-leaderboard";

// Konstanta untuk menentukan nama tempat penyimpanan pengaturan suara.
const SETTINGS_KEY = "panen-fruit-catcher-settings";


// ==================================================
// 4. FUNCTION UNTUK MENGAMBIL LEADERBOARD
// ==================================================

// Mengambil data leaderboard dari LocalStorage.
// Function ini mengembalikan array berisi data pemain.
export function getLeaderboard(): LeaderboardEntry[] {
  try {

    // Mengambil data leaderboard berdasarkan key yang sudah ditentukan.
    const saved = localStorage.getItem(LEADERBOARD_KEY);

    // Jika belum ada data yang tersimpan, kembalikan array kosong.
    if (!saved) return [];

    // Mengubah data JSON menjadi data TypeScript.
    // unknown digunakan karena bentuk data hasil JSON belum dipercaya.
    const parsed: unknown = JSON.parse(saved);

    // Memastikan data yang diambil benar-benar berbentuk array.
    if (!Array.isArray(parsed)) return [];

    // Memfilter data agar hanya pemain dengan nama string
    // dan skor number yang dimasukkan ke hasil leaderboard.
    return parsed.filter((item): item is LeaderboardEntry =>
      typeof item?.name === "string" && typeof item?.score === "number"
    );

  } catch {

    // Jika terjadi kesalahan saat membaca atau mengubah JSON,
    // kembalikan array kosong agar program tidak berhenti.
    return [];
  }
}


// ==================================================
// 5. FUNCTION UNTUK MENYIMPAN SKOR LEADERBOARD
// ==================================================

// Menerima satu data pemain berupa nama dan skor.
// Function ini tidak mengembalikan nilai (void).
export function saveLeaderboardEntry(entry: LeaderboardEntry): void {

  // Menggabungkan data leaderboard lama dengan skor pemain baru.
  // Spread operator (...) digunakan untuk menyalin isi array.
  const leaderboard = [...getLeaderboard(), entry]

    // Mengurutkan skor dari yang terbesar ke yang terkecil.
    // b.score - a.score menghasilkan urutan menurun.
    .sort((a, b) => b.score - a.score)

    // Membatasi data agar hanya 10 pemain dengan skor tertinggi.
    .slice(0, 10);

  // Mengubah array menjadi format JSON berbentuk teks,
  // kemudian menyimpannya ke LocalStorage.
  localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(leaderboard));
}


// ==================================================
// 6. FUNCTION UNTUK MENGAMBIL PENGATURAN
// ==================================================

// Mengambil pengaturan aplikasi dari LocalStorage.
// Hasilnya harus mengikuti interface AppSettings.
export function getSettings(): AppSettings {
  try {

    // Mengambil data pengaturan berdasarkan SETTINGS_KEY.
    const saved = localStorage.getItem(SETTINGS_KEY);

    // Jika belum ada pengaturan yang tersimpan,
    // gunakan pengaturan default dengan suara aktif.
    if (!saved) return { soundEnabled: true };

    // Mengubah teks JSON menjadi objek pengaturan.
    // Partial berarti properti dalam AppSettings boleh belum tersedia.
    const parsed = JSON.parse(saved) as Partial<AppSettings>;

    // Jika soundEnabled bernilai false, suara dimatikan.
    // Selain itu, suara akan dianggap aktif.
    return { soundEnabled: parsed.soundEnabled !== false };

  } catch {

    // Jika terjadi kesalahan saat membaca pengaturan,
    // gunakan pengaturan default dengan suara aktif.
    return { soundEnabled: true };
  }
}


// ==================================================
// 7. FUNCTION UNTUK MENYIMPAN PENGATURAN
// ==================================================

// Menerima data pengaturan sesuai interface AppSettings.
// Kemudian menyimpannya ke LocalStorage dalam format JSON.
export function saveSettings(settings: AppSettings): void {

  // JSON.stringify mengubah objek menjadi teks JSON
  // agar dapat disimpan ke LocalStorage.
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}