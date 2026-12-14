// Menghubungkan file CSS dan mengambil class, type, serta fungsi
// dari file lain agar bisa digunakan di main.ts.
import "./style.css";
import { AudioManager } from "./game/AudioManager";
import { Game } from "./game/Game";
import type { GameStats } from "./game/types";
import {
  getLeaderboard,
  getSettings,
  saveLeaderboardEntry,
  saveSettings
} from "./utils/storage";


// ==================================================
// 1. FUNCTION UNTUK MENGAMBIL ELEMEN HTML
// ==================================================

// Function getElement digunakan untuk mengambil elemen HTML
// berdasarkan ID dan menentukan tipe elemen menggunakan Generic Type.
function getElement<T extends HTMLElement>(id: string): T {
  const element = document.getElementById(id);

  // Jika elemen tidak ditemukan, program akan menampilkan error.
  if (!element) throw new Error(`Elemen dengan id "${id}" tidak ditemukan.`);

  // Mengembalikan elemen sesuai tipe yang ditentukan.
  return element as T;
}


// ==================================================
// 2. MENGAMBIL ELEMEN HTML YANG DIBUTUHKAN
// ==================================================

// Mengambil Canvas sebagai area untuk menggambar permainan.
const canvas = getElement<HTMLCanvasElement>("gameCanvas");

// Mengambil seluruh halaman atau tampilan game.
const menuScreen = getElement<HTMLElement>("menuScreen");
const settingsScreen = getElement<HTMLElement>("settingsScreen");
const leaderboardScreen = getElement<HTMLElement>("leaderboardScreen");
const creditsScreen = getElement<HTMLElement>("creditsScreen");
const pauseScreen = getElement<HTMLElement>("pauseScreen");
const gameOverScreen = getElement<HTMLElement>("gameOverScreen");

// Mengumpulkan semua halaman ke dalam satu array
// agar lebih mudah menampilkan dan menyembunyikan halaman.
const allScreens = [
  menuScreen,
  settingsScreen,
  leaderboardScreen,
  creditsScreen,
  pauseScreen,
  gameOverScreen
];


// ==================================================
// 3. MENGAMBIL ELEMEN HUD DAN TOMBOL
// ==================================================

// Mengambil elemen untuk menampilkan skor, level, dan nyawa.
const scoreValue = getElement<HTMLElement>("scoreValue");
const levelValue = getElement<HTMLElement>("levelValue");
const livesValue = getElement<HTMLElement>("livesValue");

// Mengambil elemen untuk menampilkan skor akhir.
const finalScoreValue = getElement<HTMLElement>("finalScoreValue");

// Mengambil daftar HTML untuk menampilkan leaderboard.
const leaderboardList = getElement<HTMLOListElement>("leaderboardList");

// Mengambil input nama pemain dan pesan penyimpanan skor.
const playerNameInput = getElement<HTMLInputElement>("playerNameInput");
const saveMessage = getElement<HTMLElement>("saveMessage");

// Mengambil elemen untuk menampilkan nama map.
const mapNameValue = getElement<HTMLElement>("mapNameValue");

// Mengambil tombol Pause.
const pauseButton = getElement<HTMLButtonElement>("pauseButton");

// Menonaktifkan tombol Pause karena permainan belum dimulai.
pauseButton.disabled = true;


// ==================================================
// 4. VARIABEL PENGATURAN DAN AUDIO
// ==================================================

// Mengambil pengaturan game yang sebelumnya disimpan.
let settings = getSettings();

// Membuat objek AudioManager untuk mengatur suara permainan.
// Status suara diambil dari pengaturan yang tersimpan.
const audio = new AudioManager(settings.soundEnabled);

// Menyimpan skor akhir pemain.
let finalScore = 0;

// Penanda untuk mengecek apakah skor sudah disimpan atau belum.
// false berarti belum disimpan, true berarti sudah disimpan.
let scoreHasBeenSaved = false;


// ==================================================
// 5. MEMBUAT OBJEK GAME
// ==================================================

// Membuat objek game dari class Game.
// Canvas digunakan sebagai area permainan dan audio untuk suara.
// onStats dan onGameOver merupakan callback function.
const game = new Game(canvas, audio, {
  onStats: updateHud,           // Dipanggil ketika statistik game berubah.
  onGameOver: handleGameOver    // Dipanggil ketika permainan berakhir.
});


// ==================================================
// 6. FUNCTION UNTUK MEMPERBARUI HUD
// ==================================================

// Function ini menerima data statistik permainan
// dengan tipe GameStats dan memperbarui tampilan HTML.
function updateHud(stats: GameStats): void {

  // Menampilkan skor, level, dan jumlah nyawa terbaru.
  // String() mengubah angka menjadi teks.
  scoreValue.textContent = String(stats.score);
  levelValue.textContent = String(stats.level);
  livesValue.textContent = String(stats.lives);

  // Menampilkan nama map pada tooltip Canvas.
  canvas.title = `Map: ${stats.mapName}`;

  // Menampilkan nama map pada elemen HTML.
  mapNameValue.textContent = `Map: ${stats.mapName}`;
}


// ==================================================
// 7. FUNCTION UNTUK MENAMPILKAN HALAMAN
// ==================================================

// Menampilkan halaman yang dipilih dan menyembunyikan halaman lainnya.
function showScreen(screenToShow: HTMLElement): void {

  // Melakukan perulangan pada semua halaman yang ada di allScreens.
  for (const screen of allScreens) {

    // Halaman yang dipilih ditampilkan.
    // Halaman lainnya disembunyikan.
    screen.hidden = screen !== screenToShow;
  }
}


// ==================================================
// 8. FUNCTION UNTUK KEMBALI KE MENU UTAMA
// ==================================================

// Menghentikan permainan, menonaktifkan tombol Pause,
// kemudian menampilkan halaman menu utama.
function showMenu(): void {
  game.stop();
  pauseButton.disabled = true;
  showScreen(menuScreen);
}


// ==================================================
// 9. FUNCTION UNTUK MEMULAI PERMAINAN
// ==================================================

// Function ini dijalankan ketika pemain menekan tombol Play.
function startGame(): void {

  // Mengatur ulang status penyimpanan skor.
  scoreHasBeenSaved = false;

  // Mengosongkan pesan dan input nama pemain.
  saveMessage.textContent = "";
  playerNameInput.value = "";

  // Mengaktifkan tombol Pause karena permainan dimulai.
  pauseButton.disabled = false;

  // Memulai permainan melalui class Game.
  game.start();

  // Menyembunyikan halaman menu agar area permainan terlihat.
  showScreen(menuScreen);
  menuScreen.hidden = true;
}


// ==================================================
// 10. FUNCTION KETIKA GAME OVER
// ==================================================

// Function ini dipanggil ketika permainan berakhir.
// Parameter stats berisi statistik terakhir permainan.
function handleGameOver(stats: GameStats): void {

  // Menyimpan skor terakhir pemain.
  finalScore = stats.score;

  // Menonaktifkan tombol Pause.
  pauseButton.disabled = true;

  // Menampilkan skor akhir pada halaman Game Over.
  finalScoreValue.textContent = String(stats.score);

  // Mengosongkan pesan penyimpanan skor.
  saveMessage.textContent = "";

  // Menampilkan halaman Game Over.
  showScreen(gameOverScreen);
}


// ==================================================
// 11. FUNCTION UNTUK MENAMPILKAN LEADERBOARD
// ==================================================

// Mengambil data leaderboard dan menampilkannya ke halaman HTML.
function renderLeaderboard(): void {

  // Mengambil daftar skor yang tersimpan.
  const entries = getLeaderboard();

  // Menghapus daftar lama sebelum menampilkan data terbaru.
  leaderboardList.replaceChildren();

  // Mengecek apakah leaderboard masih kosong.
  if (entries.length === 0) {

    // Membuat elemen daftar baru untuk pesan kosong.
    const emptyItem = document.createElement("li");
    emptyItem.textContent = "Belum ada skor. Jadilah pemain pertama!";

    // Memasukkan pesan ke dalam daftar leaderboard.
    leaderboardList.append(emptyItem);
    return;
  }

  // Melakukan perulangan pada setiap data pemain.
  for (const entry of entries) {

    // Membuat elemen untuk nama dan skor pemain.
    const item = document.createElement("li");
    const name = document.createElement("span");
    const score = document.createElement("strong");

    // Mengisi elemen dengan nama dan skor pemain.
    name.textContent = entry.name;
    score.textContent = String(entry.score);

    // Menggabungkan nama dan skor ke dalam satu daftar.
    item.append(name, score);

    // Memasukkan daftar pemain ke halaman leaderboard.
    leaderboardList.append(item);
  }
}


// ==================================================
// 12. FUNCTION UNTUK MENGAKTIFKAN DAN MEMATIKAN SUARA
// ==================================================

// Mengubah status suara dari aktif menjadi mati atau sebaliknya.
function toggleSound(): void {

  // Membuat pengaturan suara baru dengan status kebalikan.
  settings = { soundEnabled: !settings.soundEnabled };

  // Menyimpan pengaturan suara ke penyimpanan.
  saveSettings(settings);

  // Mengubah status suara pada AudioManager.
  audio.setEnabled(settings.soundEnabled);

  // Memperbarui tulisan pada tombol suara.
  updateSoundButtons();
}


// ==================================================
// 13. FUNCTION UNTUK MEMPERBARUI TOMBOL SUARA
// ==================================================

// Menampilkan tulisan sesuai kondisi suara permainan.
function updateSoundButtons(): void {

  // Jika suara aktif, tampilkan "Suara: Aktif".
  // Jika tidak, tampilkan "Suara: Mati".
  const text = settings.soundEnabled ? "Suara: Aktif" : "Suara: Mati";

  // Memperbarui tulisan pada kedua tombol suara.
  getElement<HTMLButtonElement>("topSoundButton").textContent = text;
  getElement<HTMLButtonElement>("settingsSoundButton").textContent = text;
}


// ==================================================
// 14. EVENT LISTENER UNTUK MENU UTAMA
// ==================================================

// addEventListener digunakan untuk mendeteksi aksi pengguna.

// Tombol Play menjalankan function startGame.
getElement<HTMLButtonElement>("playButton").addEventListener("click", startGame);

// Tombol Settings membuka halaman pengaturan.
getElement<HTMLButtonElement>("settingsButton").addEventListener("click", () => showScreen(settingsScreen));

// Tombol Leaderboard mengambil data dan menampilkan halaman leaderboard.
getElement<HTMLButtonElement>("leaderboardButton").addEventListener("click", () => {
  renderLeaderboard();
  showScreen(leaderboardScreen);
});

// Tombol Credits membuka halaman informasi pembuat game.
getElement<HTMLButtonElement>("creditsButton").addEventListener("click", () => showScreen(creditsScreen));


// ==================================================
// 15. TOMBOL KEMBALI DARI HALAMAN MENU
// ==================================================

// Setiap tombol Back akan membawa pemain kembali ke menu utama.
getElement<HTMLButtonElement>("settingsBackButton").addEventListener("click", () => showScreen(menuScreen));
getElement<HTMLButtonElement>("leaderboardBackButton").addEventListener("click", () => showScreen(menuScreen));
getElement<HTMLButtonElement>("creditsBackButton").addEventListener("click", () => showScreen(menuScreen));


// ==================================================
// 16. EVENT LISTENER UNTUK PENGATURAN SUARA
// ==================================================

// Kedua tombol ini menjalankan function toggleSound
// untuk mengaktifkan atau mematikan suara.
getElement<HTMLButtonElement>("topSoundButton").addEventListener("click", toggleSound);
getElement<HTMLButtonElement>("settingsSoundButton").addEventListener("click", toggleSound);


// ==================================================
// 17. PAUSE DAN RESUME PERMAINAN
// ==================================================

// Ketika tombol Pause ditekan, permainan dihentikan sementara
// dan halaman Pause ditampilkan.
pauseButton.addEventListener("click", () => {
  game.pause();
  showScreen(pauseScreen);
});

// Tombol Resume digunakan untuk melanjutkan permainan.
getElement<HTMLButtonElement>("resumeButton").addEventListener("click", () => {
  game.resume();
  pauseScreen.hidden = true;
});

// Tombol Restart menjalankan ulang permainan.
getElement<HTMLButtonElement>("restartPauseButton").addEventListener("click", startGame);

// Tombol Menu menghentikan permainan dan kembali ke menu utama.
getElement<HTMLButtonElement>("menuPauseButton").addEventListener("click", showMenu);


// ==================================================
// 18. TOMBOL PADA HALAMAN GAME OVER
// ==================================================

// Ketika tombol Save Score ditekan, skor pemain akan disimpan.
getElement<HTMLButtonElement>("saveScoreButton").addEventListener("click", () => {

  // Mengecek apakah skor sudah pernah disimpan.
  if (scoreHasBeenSaved) {
    saveMessage.textContent = "Skor ini sudah disimpan.";
    return;
  }

  // Mengambil nama pemain.
  // Jika input kosong, nama akan menggunakan "Pemain".
  const name = playerNameInput.value.trim() || "Pemain";

  // Menyimpan nama dan skor pemain ke leaderboard.
  saveLeaderboardEntry({ name, score: finalScore });

  // Mengubah status menjadi sudah disimpan.
  scoreHasBeenSaved = true;

  // Menampilkan pesan bahwa skor berhasil disimpan.
  saveMessage.textContent = "Skor berhasil disimpan!";
});

// Tombol Play Again memulai permainan kembali.
getElement<HTMLButtonElement>("playAgainButton").addEventListener("click", startGame);

// Tombol Main Menu kembali ke menu utama.
getElement<HTMLButtonElement>("menuGameOverButton").addEventListener("click", showMenu);


// ==================================================
// 19. KONTROL LAYAR SENTUH
// ==================================================

// Function ini digunakan untuk mengatur tombol gerak kiri dan kanan.
// Parameter direction menentukan arah gerakan:
// -1 untuk kiri dan 1 untuk kanan.
function setupDirectionButton(id: string, direction: -1 | 1): void {

  // Mengambil tombol berdasarkan ID.
  const button = getElement<HTMLButtonElement>(id);

  // Ketika tombol disentuh atau ditekan,
  // pemain akan bergerak sesuai arah yang ditentukan.
  button.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    game.setMoveDirection(direction);
  });

  // Function untuk menghentikan gerakan pemain.
  const release = (): void => game.setMoveDirection(0);

  // Gerakan berhenti ketika tombol dilepas,
  // kursor keluar dari tombol, atau sentuhan dibatalkan.
  button.addEventListener("pointerup", release);
  button.addEventListener("pointerleave", release);
  button.addEventListener("pointercancel", release);
}


// ==================================================
// 20. MENGATUR TOMBOL ARAH KIRI DAN KANAN
// ==================================================

// Mengatur tombol kiri dengan nilai -1.
setupDirectionButton("leftButton", -1);

// Mengatur tombol kanan dengan nilai 1.
setupDirectionButton("rightButton", 1);


// ==================================================
// 21. MENAMPILKAN STATUS SUARA SAAT GAME DIBUKA
// ==================================================

// Memperbarui tulisan tombol suara berdasarkan
// pengaturan suara yang sudah diambil sebelumnya.
updateSoundButtons();