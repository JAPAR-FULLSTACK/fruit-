// ==================================================
// 1. IMPORT FILE YANG DIBUTUHKAN
// ==================================================

// Mengambil class AudioManager untuk mengatur efek suara game.
import { AudioManager } from "./AudioManager";

// Mengambil class Fruit untuk membuat dan mengatur buah.
import { Fruit } from "./Fruit";

// Mengambil class MapManager untuk mengatur tampilan map.
import { MapManager } from "./MapManager";

// Mengambil class Player untuk mengatur keranjang pemain.
import { Player } from "./Player";

// Mengambil tipe data GameStats dari file types.ts.
import type { GameStats } from "./types";

// Mengambil konstanta yang digunakan dalam permainan.
import {
  CANVAS_HEIGHT,
  CANVAS_WIDTH,
  FRUIT_COLORS,
  POINTS_PER_FRUIT,
  POINTS_PER_LEVEL,
  STARTING_LIVES
} from "../utils/constants";


// ==================================================
// 2. INTERFACE GAMECALLBACKS
// ==================================================

// Interface digunakan untuk menentukan bentuk data callback
// yang harus diberikan ketika objek Game dibuat.
interface GameCallbacks {

  // Dipanggil untuk mengirim informasi skor, level,
  // nyawa, dan nama map ke tampilan HTML.
  onStats: (stats: GameStats) => void;

  // Dipanggil ketika permainan sudah berakhir.
  onGameOver: (stats: GameStats) => void;
}


// ==================================================
// 3. CLASS GAME
// ==================================================

// Class Game merupakan pusat pengaturan jalannya permainan.
// Class ini mengatur pemain, buah, skor, level, nyawa,
// pergerakan, tabrakan, dan proses permainan.
export class Game {

  // Menyimpan context Canvas 2D untuk menggambar objek game.
  // readonly berarti nilainya tidak bisa diganti setelah dibuat.
  private readonly ctx: CanvasRenderingContext2D;

  // Membuat objek Player untuk mengatur keranjang pemain.
  private readonly player: Player;

  // Membuat objek MapManager untuk mengatur tema map.
  private readonly mapManager = new MapManager();

  // Array untuk menyimpan semua buah yang sedang muncul.
  private readonly fruits: Fruit[] = [];

  // Menyimpan skor pemain dengan nilai awal 0.
  private score = 0;

  // Menyimpan jumlah nyawa awal sesuai konstanta.
  private lives = STARTING_LIVES;

  // Menentukan level awal permainan, yaitu level 1.
  private level = 1;

  // Menghitung waktu untuk menentukan kapan buah muncul.
  private spawnTimer = 0;

  // Menentukan apakah permainan sedang berjalan.
  private active = false;

  // Menentukan apakah permainan sedang dijeda.
  private paused = false;

  // Menandai apakah tombol kiri sedang ditekan.
  private leftPressed = false;

  // Menandai apakah tombol kanan sedang ditekan.
  private rightPressed = false;

  // Menyimpan arah gerakan dari tombol layar sentuh.
  // -1 berarti kiri, 0 berarti diam, dan 1 berarti kanan.
  private mobileDirection = 0;

  // Menyimpan waktu frame sebelumnya untuk menghitung deltaTime.
  private lastFrameTime = 0;

  // Menyimpan ID animasi dari requestAnimationFrame.
  private animationId = 0;


  // ==================================================
  // 4. CONSTRUCTOR
  // ==================================================

  // Constructor dijalankan ketika objek Game dibuat.
  // Menerima Canvas, AudioManager, dan fungsi callback.
  constructor(
    private readonly canvas: HTMLCanvasElement,
    private readonly audio: AudioManager,
    private readonly callbacks: GameCallbacks
  ) {

    // Mengambil context 2D dari Canvas untuk menggambar game.
    const context = canvas.getContext("2d");

    // Memeriksa apakah browser mendukung Canvas 2D.
    // Jika tidak didukung, program akan menampilkan error.
    if (!context) throw new Error("Browser ini tidak mendukung Canvas 2D.");

    // Menyimpan context Canvas ke dalam properti class.
    this.ctx = context;

    // Membuat objek Player dengan ukuran area permainan.
    this.player = new Player(CANVAS_WIDTH, CANVAS_HEIGHT);

    // Menggambar tampilan awal permainan.
    this.draw();

    // Mengirim statistik awal ke tampilan HTML.
    this.sendStats();

    // Mengaktifkan kontrol keyboard.
    this.addKeyboardControls();
  }


  // ==================================================
  // 5. FUNCTION START
  // ==================================================

  // Function start digunakan untuk memulai permainan.
  start(): void {

    // Mengatur ulang skor menjadi 0.
    this.score = 0;

    // Mengembalikan jumlah nyawa ke nilai awal.
    this.lives = STARTING_LIVES;

    // Mengembalikan level ke level 1.
    this.level = 1;

    // Mengatur ulang penghitung waktu kemunculan buah.
    this.spawnTimer = 0;

    // Menghapus semua buah yang masih ada di layar.
    this.fruits.length = 0;

    // Mengembalikan posisi pemain ke tengah Canvas.
    this.player.x = CANVAS_WIDTH / 2;

    // Menghentikan arah gerakan kontrol layar sentuh.
    this.mobileDirection = 0;

    // Menandakan permainan sedang aktif.
    this.active = true;

    // Menandakan permainan tidak sedang dijeda.
    this.paused = false;

    // Mengambil waktu saat ini untuk memulai perhitungan frame.
    this.lastFrameTime = performance.now();

    // Mengirim informasi statistik awal ke tampilan HTML.
    this.sendStats();

    // Membatalkan animasi sebelumnya agar tidak berjalan ganda.
    cancelAnimationFrame(this.animationId);

    // Menjalankan game loop menggunakan requestAnimationFrame.
    this.animationId = requestAnimationFrame(this.loop);
  }


  // ==================================================
  // 6. FUNCTION PAUSE
  // ==================================================

  // Function ini digunakan untuk menjeda permainan.
  pause(): void {

    // Permainan hanya bisa dijeda jika sedang aktif.
    if (this.active) this.paused = true;
  }


  // ==================================================
  // 7. FUNCTION RESUME
  // ==================================================

  // Function ini digunakan untuk melanjutkan permainan.
  resume(): void {

    // Permainan hanya bisa dilanjutkan jika masih aktif.
    if (this.active) this.paused = false;
  }


  // ==================================================
  // 8. FUNCTION STOP
  // ==================================================

  // Function stop digunakan untuk menghentikan permainan.
  stop(): void {

    // Mengubah status permainan menjadi tidak aktif.
    this.active = false;

    // Memastikan permainan tidak dalam kondisi pause.
    this.paused = false;

    // Membatalkan proses animasi yang sedang berjalan.
    cancelAnimationFrame(this.animationId);
  }


  // ==================================================
  // 9. FUNCTION SET MOVE DIRECTION
  // ==================================================

  // Mengatur arah gerakan pemain dari tombol layar sentuh.
  // -1 untuk kiri, 0 untuk diam, dan 1 untuk kanan.
  setMoveDirection(direction: -1 | 0 | 1): void {

    // Menyimpan arah gerakan yang diterima.
    this.mobileDirection = direction;
  }


  // ==================================================
  // 10. FUNCTION ADD KEYBOARD CONTROLS
  // ==================================================

  // Mengatur kontrol pemain menggunakan keyboard.
  private addKeyboardControls(): void {

    // Mendeteksi ketika tombol keyboard ditekan.
    window.addEventListener("keydown", (event) => {

      // Mengubah nama tombol menjadi huruf kecil
      // agar lebih mudah diperiksa.
      const key = event.key.toLowerCase();

      // Mencegah halaman ikut bergulir ketika tombol panah ditekan.
      if (["arrowleft", "arrowright", "a", "d"].includes(key)) {
        event.preventDefault();
      }

      // Jika tombol panah kiri atau A ditekan,
      // tandai bahwa pemain ingin bergerak ke kiri.
      if (key === "arrowleft" || key === "a") {
        this.leftPressed = true;
      }

      // Jika tombol panah kanan atau D ditekan,
      // tandai bahwa pemain ingin bergerak ke kanan.
      if (key === "arrowright" || key === "d") {
        this.rightPressed = true;
      }
    });


    // Mendeteksi ketika tombol keyboard dilepaskan.
    window.addEventListener("keyup", (event) => {

      // Mengubah nama tombol menjadi huruf kecil.
      const key = event.key.toLowerCase();

      // Jika tombol kiri atau A dilepas,
      // status gerakan ke kiri diubah menjadi false.
      if (key === "arrowleft" || key === "a") {
        this.leftPressed = false;
      }

      // Jika tombol kanan atau D dilepas,
      // status gerakan ke kanan diubah menjadi false.
      if (key === "arrowright" || key === "d") {
        this.rightPressed = false;
      }
    });


    // Mendeteksi ketika jendela browser kehilangan fokus.
    window.addEventListener("blur", () => {

      // Menghentikan semua status gerakan agar pemain
      // tidak terus bergerak ketika browser tidak aktif.
      this.leftPressed = false;
      this.rightPressed = false;
      this.mobileDirection = 0;
    });
  }


  // ==================================================
  // 11. FUNCTION LOOP
  // ==================================================

  // Game loop merupakan proses utama yang dijalankan
  // browser berulang kali untuk memperbarui dan menggambar game.
  //
  // Arrow function digunakan agar nilai this tetap mengarah
  // ke objek Game ketika function dipanggil oleh browser.
  private loop = (time: number): void => {

    // Jika permainan tidak aktif, hentikan game loop.
    if (!this.active) return;

    // Menghitung selisih waktu antara frame sekarang
    // dan frame sebelumnya, lalu mengubahnya menjadi detik.
    // Math.min membatasi deltaTime maksimal sebesar 0,04 detik.
    const deltaTime = Math.min((time - this.lastFrameTime) / 1000, 0.04);

    // Menyimpan waktu frame saat ini untuk perhitungan berikutnya.
    this.lastFrameTime = time;

    // Jika permainan tidak sedang dijeda,
    // jalankan proses pembaruan game.
    if (!this.paused) this.update(deltaTime);

    // Menggambar ulang tampilan game.
    // Tetap dilakukan ketika pause agar tampilan tetap terlihat.
    this.draw();

    // Jika permainan masih aktif, jalankan game loop berikutnya.
    if (this.active) {
      this.animationId = requestAnimationFrame(this.loop);
    }
  };


  // ==================================================
  // 12. FUNCTION UPDATE
  // ==================================================

  // Function update digunakan untuk memperbarui seluruh
  // proses permainan seperti gerakan pemain, buah,
  // skor, level, nyawa, dan tabrakan.
  private update(deltaTime: number): void {

    // Menentukan arah awal gerakan dari tombol layar sentuh.
    let direction = this.mobileDirection;

    // Jika hanya tombol kiri yang ditekan, pemain bergerak ke kiri.
    if (this.leftPressed && !this.rightPressed) direction = -1;

    // Jika hanya tombol kanan yang ditekan, pemain bergerak ke kanan.
    if (this.rightPressed && !this.leftPressed) direction = 1;

    // Jika tombol kiri dan kanan ditekan bersamaan,
    // pemain tidak bergerak.
    if (this.leftPressed && this.rightPressed) direction = 0;


    // Memperbarui posisi pemain sesuai arah dan deltaTime.
    this.player.update(direction, deltaTime);


    // ==================================================
    // 13. MENGATUR KEMUNCULAN BUAH
    // ==================================================

    // Menentukan jeda kemunculan buah berdasarkan level.
    // Semakin tinggi level, semakin pendek jeda kemunculan buah.
    // Math.max memastikan jeda tidak kurang dari 350 milidetik.
    const spawnInterval = Math.max(350, 1000 - (this.level - 1) * 70);

    // Menambahkan waktu yang berlalu ke spawnTimer.
    // deltaTime dikalikan 1000 agar menjadi milidetik.
    this.spawnTimer += deltaTime * 1000;

    // Jika waktu sudah mencapai jeda kemunculan buah,
    // buat buah baru.
    if (this.spawnTimer >= spawnInterval) {

      // Mengatur ulang timer agar menghitung kemunculan berikutnya.
      this.spawnTimer = 0;

      // Memanggil function untuk membuat buah baru.
      this.spawnFruit();
    }


    // ==================================================
    // 14. MENGAMBIL BATAS KERANJANG PEMAIN
    // ==================================================

    // Mengambil batas area keranjang untuk mengecek tabrakan
    // antara buah dengan pemain.
    const basket = this.player.getBounds();


    // ==================================================
    // 15. MEMERIKSA SELURUH BUAH
    // ==================================================

    // Perulangan dimulai dari buah terakhir menuju buah pertama.
    // Cara ini digunakan agar elemen array aman dihapus saat looping.
    for (let index = this.fruits.length - 1; index >= 0; index--) {

      // Mengambil buah berdasarkan posisi index.
      const fruit = this.fruits[index];

      // Memperbarui posisi buah agar terus bergerak ke bawah.
      fruit.update(deltaTime);


      // ==================================================
      // 16. MENGECEK TABRAKAN BUAH DENGAN KERANJANG
      // ==================================================

      // Memeriksa apakah posisi horizontal buah berada
      // di antara batas kiri dan kanan keranjang.
      const fruitIsOverBasket =
        fruit.x >= basket.left && fruit.x <= basket.right;

      // Memeriksa apakah posisi vertikal buah bersentuhan
      // dengan area atas dan bawah keranjang.
      const fruitTouchesBasket =
        fruit.y + fruit.radius >= basket.top &&
        fruit.y - fruit.radius <= basket.bottom;


      // Jika buah berada di atas keranjang dan bersentuhan,
      // berarti buah berhasil ditangkap.
      if (fruitIsOverBasket && fruitTouchesBasket) {

        // Menghapus buah yang berhasil ditangkap dari array.
        this.fruits.splice(index, 1);

        // Menambahkan 10 poin sesuai konstanta.
        this.score += POINTS_PER_FRUIT;

        // Menghitung level berdasarkan skor.
        // Setiap 50 poin akan menaikkan satu level.
        this.level = Math.floor(this.score / POINTS_PER_LEVEL) + 1;

        // Memainkan efek suara ketika buah berhasil ditangkap.
        this.audio.playCatch();

        // Melanjutkan pemeriksaan buah berikutnya.
        continue;
      }


      // ==================================================
      // 17. MENGECEK BUAH YANG TERLEWAT
      // ==================================================

      // Jika bagian atas buah sudah melewati batas bawah Canvas,
      // berarti buah terlewat dan tidak berhasil ditangkap.
      if (fruit.y - fruit.radius > CANVAS_HEIGHT) {

        // Menghapus buah yang sudah terlewat dari array.
        this.fruits.splice(index, 1);

        // Mengurangi satu nyawa pemain.
        this.lives -= 1;


        // Mengecek apakah nyawa pemain sudah habis.
        if (this.lives <= 0) {

          // Memastikan jumlah nyawa tidak kurang dari 0.
          this.lives = 0;

          // Menandakan permainan sudah tidak aktif.
          this.active = false;

          // Mengirim statistik terakhir ke tampilan HTML.
          this.sendStats();

          // Memanggil callback Game Over
          // untuk menampilkan hasil akhir permainan.
          this.callbacks.onGameOver(this.getStats());

          // Menghentikan proses update karena permainan selesai.
          return;
        }
      }
    }


    // Mengirim informasi statistik terbaru ke tampilan HTML.
    this.sendStats();
  }


  // ==================================================
  // 18. FUNCTION SPAWNFRUIT
  // ==================================================

  // Function ini digunakan untuk membuat buah baru
  // dengan posisi, kecepatan, dan warna secara acak.
  private spawnFruit(): void {

    // Memberikan jarak 35 pixel dari sisi kiri dan kanan Canvas.
    const margin = 35;

    // Menentukan posisi horizontal buah secara acak.
    const x = margin + Math.random() * (CANVAS_WIDTH - margin * 2);

    // Menentukan kecepatan jatuh buah.
    // Semakin tinggi level, semakin cepat buah jatuh.
    const speed = 145 + (this.level - 1) * 22;

    // Memilih warna buah secara acak dari array FRUIT_COLORS.
    const color = FRUIT_COLORS[
      Math.floor(Math.random() * FRUIT_COLORS.length)
    ];

    // Membuat objek Fruit baru.
    // Buah dimulai dari posisi Y -20, yaitu di atas Canvas.
    this.fruits.push(new Fruit(x, -20, speed, color));
  }


  // ==================================================
  // 19. FUNCTION DRAW
  // ==================================================

  // Function draw digunakan untuk menggambar seluruh objek game.
  private draw(): void {

    // Menggambar background dan map sesuai level saat ini.
    this.mapManager.draw(
      this.ctx,
      CANVAS_WIDTH,
      CANVAS_HEIGHT,
      this.level
    );

    // Menggambar seluruh buah yang berada di dalam array.
    for (const fruit of this.fruits) {
      fruit.draw(this.ctx);
    }

    // Menggambar keranjang atau pemain.
    this.player.draw(this.ctx);
  }


  // ==================================================
  // 20. FUNCTION GETSTATS
  // ==================================================

  // Mengambil seluruh informasi statistik permainan
  // dan mengembalikannya dalam bentuk GameStats.
  private getStats(): GameStats {
    return {

      // Mengembalikan skor pemain.
      score: this.score,

      // Mengembalikan level permainan.
      level: this.level,

      // Mengembalikan jumlah nyawa.
      lives: this.lives,

      // Mengambil nama map berdasarkan level saat ini.
      mapName: this.mapManager.getTheme(this.level).name
    };
  }


  // ==================================================
  // 21. FUNCTION SENDSTATS
  // ==================================================

  // Mengirim data statistik game ke callback onStats.
  // Callback ini nantinya digunakan oleh main.ts
  // untuk memperbarui tampilan skor, level, nyawa, dan map.
  private sendStats(): void {
    this.callbacks.onStats(this.getStats());
  }
}