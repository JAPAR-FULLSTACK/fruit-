// ==================================================
// 1. CLASS PLAYER
// ==================================================

// Class Player digunakan untuk membuat dan mengatur
// keranjang yang dikendalikan oleh pemain dalam game.
export class Player {

  // Menyimpan posisi horizontal keranjang.
  // Nilainya dapat berubah ketika pemain bergerak.
  x: number;

  // Menentukan lebar keranjang sebesar 112 pixel.
  // readonly berarti nilainya tidak bisa diubah.
  readonly width = 112;

  // Menentukan tinggi keranjang sebesar 38 pixel.
  readonly height = 38;

  // Menentukan kecepatan gerakan keranjang sebesar 440.
  readonly speed = 440;

  // Menyimpan posisi vertikal keranjang.
  // Posisi ini ditentukan ketika constructor dijalankan.
  readonly y: number;


  // ==================================================
  // 2. CONSTRUCTOR
  // ==================================================

  // Constructor menerima ukuran lebar dan tinggi Canvas.
  // private canvasWidth membuat canvasWidth menjadi properti class.
  // canvasHeight digunakan untuk menentukan posisi awal keranjang.
  constructor(private canvasWidth: number, canvasHeight: number) {

    // Menentukan posisi awal keranjang di tengah Canvas.
    this.x = canvasWidth / 2;

    // Menentukan posisi vertikal keranjang dekat bagian bawah Canvas.
    this.y = canvasHeight - 58;
  }


  // ==================================================
  // 3. FUNCTION UPDATE
  // ==================================================

  // Function update digunakan untuk menggerakkan keranjang.
  // direction menentukan arah gerakan:
  // -1 = kiri, 1 = kanan, 0 = diam.
  // deltaTime digunakan agar gerakan menyesuaikan waktu.
  update(direction: number, deltaTime: number): void {

    // Mengubah posisi horizontal keranjang berdasarkan
    // arah gerakan, kecepatan, dan waktu.
    this.x += direction * this.speed * deltaTime;


    // ==================================================
    // 4. MEMBATASI GERAKAN KERANJANG
    // ==================================================

    // Menghitung setengah lebar keranjang.
    const halfWidth = this.width / 2;

    // Membatasi posisi keranjang agar tidak keluar dari Canvas.
    // Math.max menentukan batas paling kiri.
    // Math.min menentukan batas paling kanan.
    this.x = Math.max(
      halfWidth,
      Math.min(this.canvasWidth - halfWidth, this.x)
    );
  }


  // ==================================================
  // 5. FUNCTION DRAW
  // ==================================================

  // Function draw digunakan untuk menggambar keranjang
  // menggunakan Canvas API.
  draw(ctx: CanvasRenderingContext2D): void {

    // Menyimpan kondisi Canvas sebelum menggambar keranjang.
    ctx.save();

    // Memindahkan titik koordinat gambar ke posisi keranjang.
    ctx.translate(this.x, this.y);


    // ==================================================
    // 6. MENGGAMBAR BADAN KERANJANG
    // ==================================================

    // Menentukan warna badan keranjang menjadi cokelat.
    ctx.fillStyle = "#a96c3f";

    // Memulai jalur gambar baru.
    ctx.beginPath();

    // Menentukan titik awal gambar di sisi kiri atas.
    ctx.moveTo(-this.width / 2, 0);

    // Menggambar garis ke sisi kanan atas.
    ctx.lineTo(this.width / 2, 0);

    // Menggambar sisi kanan bawah keranjang.
    ctx.lineTo(this.width / 2 - 13, this.height);

    // Menggambar sisi kiri bawah keranjang.
    ctx.lineTo(-this.width / 2 + 13, this.height);

    // Menutup bentuk keranjang agar menjadi bidang tertutup.
    ctx.closePath();

    // Memberikan warna pada badan keranjang.
    ctx.fill();


    // ==================================================
    // 7. MENGGAMBAR GARIS TEPI KERANJANG
    // ==================================================

    // Menentukan warna garis tepi keranjang.
    ctx.strokeStyle = "#70472f";

    // Mengatur ketebalan garis sebesar 7 pixel.
    ctx.lineWidth = 7;

    // Membuat ujung garis menjadi bulat.
    ctx.lineCap = "round";

    // Memulai jalur gambar baru.
    ctx.beginPath();

    // Menentukan titik awal garis tepi.
    ctx.moveTo(-this.width / 2 - 3, 0);

    // Menentukan titik akhir garis tepi.
    ctx.lineTo(this.width / 2 + 3, 0);

    // Menggambar garis tepi atas keranjang.
    ctx.stroke();


    // ==================================================
    // 8. MENGGAMBAR GARIS ANYAMAN KERANJANG
    // ==================================================

    // Menentukan warna garis anyaman.
    ctx.strokeStyle = "#d89a5d";

    // Mengatur ketebalan garis anyaman sebesar 3 pixel.
    ctx.lineWidth = 3;

    // Perulangan untuk membuat beberapa garis vertikal.
    // Dimulai dari -38, bertambah 19, dan berhenti sampai 38.
    for (let x = -38; x <= 38; x += 19) {

      // Memulai jalur gambar baru.
      ctx.beginPath();

      // Menentukan titik awal garis anyaman.
      ctx.moveTo(x, 8);

      // Menentukan titik akhir garis anyaman.
      ctx.lineTo(x, 31);

      // Menggambar garis anyaman.
      ctx.stroke();
    }


    // ==================================================
    // 9. MENGEMBALIKAN KONDISI CANVAS
    // ==================================================

    // Mengembalikan kondisi Canvas seperti sebelum keranjang digambar.
    // Agar perubahan koordinat dan warna tidak memengaruhi objek lain.
    ctx.restore();
  }


  // ==================================================
  // 10. FUNCTION GETBOUNDS
  // ==================================================

  // Function getBounds digunakan untuk mendapatkan batas keranjang.
  // Data ini digunakan oleh Game.ts untuk memeriksa tabrakan buah.
  getBounds() {

    // Mengembalikan posisi batas kiri, kanan, atas, dan bawah keranjang.
    return {

      // Batas paling kiri keranjang.
      left: this.x - this.width / 2,

      // Batas paling kanan keranjang.
      right: this.x + this.width / 2,

      // Batas bagian atas keranjang.
      top: this.y,

      // Batas bagian bawah keranjang.
      bottom: this.y + this.height
    };
  }
}