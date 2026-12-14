// ==================================================
// 1. CLASS FRUIT
// ==================================================

// Class Fruit digunakan untuk membuat dan mengatur objek buah
// yang muncul dan jatuh di dalam area permainan Canvas.
export class Fruit {

  // Menentukan ukuran jari-jari buah sebesar 15 pixel.
  // readonly berarti nilainya tidak bisa diubah setelah dibuat.
  readonly radius = 15;


  // ==================================================
  // 2. CONSTRUCTOR
  // ==================================================

  // Constructor digunakan untuk menerima data awal buah.
  // public membuat parameter sekaligus menjadi properti class
  // sehingga bisa diakses dari luar class.
  constructor(
    public x: number,       // Posisi horizontal buah.
    public y: number,       // Posisi vertikal buah.
    public speed: number,   // Kecepatan jatuhnya buah.
    public color: string    // Warna buah.
  ) {}


  // ==================================================
  // 3. FUNCTION UPDATE
  // ==================================================

  // Function update digunakan untuk memperbarui posisi buah.
  // deltaTime digunakan agar pergerakan buah menyesuaikan waktu.
  update(deltaTime: number): void {

    // Menambahkan posisi Y berdasarkan kecepatan dan deltaTime.
    // Karena nilai Y bertambah, buah bergerak ke bawah.
    this.y += this.speed * deltaTime;
  }


  // ==================================================
  // 4. FUNCTION DRAW
  // ==================================================

  // Function draw digunakan untuk menggambar buah pada Canvas.
  // ctx merupakan objek CanvasRenderingContext2D
  // yang menyediakan perintah untuk menggambar.
  draw(ctx: CanvasRenderingContext2D): void {

    // Menyimpan kondisi Canvas sebelum gambar buah dibuat.
    ctx.save();

    // Memindahkan titik koordinat gambar ke posisi buah.
    ctx.translate(this.x, this.y);


    // ==================================================
    // 5. MENGGAMBAR BENTUK DASAR BUAH
    // ==================================================

    // Menentukan warna isi buah sesuai properti color.
    ctx.fillStyle = this.color;

    // Memulai pembuatan jalur gambar baru.
    ctx.beginPath();

    // Membuat bentuk lingkaran sebagai badan buah.
    // 0, 0 merupakan posisi lingkaran setelah translate.
    // this.radius merupakan ukuran jari-jari buah.
    // Math.PI * 2 menghasilkan lingkaran penuh.
    ctx.arc(0, 0, this.radius, 0, Math.PI * 2);

    // Mengisi lingkaran dengan warna buah.
    ctx.fill();


    // ==================================================
    // 6. MENGGAMBAR TANGKAI BUAH
    // ==================================================

    // Menentukan warna tangkai buah menjadi cokelat.
    ctx.strokeStyle = "#65452d";

    // Mengatur ketebalan garis tangkai sebesar 3 pixel.
    ctx.lineWidth = 3;

    // Memulai jalur gambar tangkai.
    ctx.beginPath();

    // Menentukan titik awal tangkai.
    ctx.moveTo(0, -this.radius + 2);

    // Menentukan titik akhir tangkai.
    ctx.lineTo(2, -this.radius - 5);

    // Menggambar garis tangkai.
    ctx.stroke();


    // ==================================================
    // 7. MENGGAMBAR DAUN BUAH
    // ==================================================

    // Menentukan warna daun menjadi hijau.
    ctx.fillStyle = "#557c45";

    // Memulai jalur gambar daun.
    ctx.beginPath();

    // Membuat bentuk oval menggunakan ellipse().
    // 7 dan -this.radius - 3 adalah posisi daun.
    // 6 dan 3 merupakan ukuran horizontal dan vertikal.
    // -0.5 merupakan sudut kemiringan daun dalam radian.
    ctx.ellipse(
      7,
      -this.radius - 3,
      6,
      3,
      -0.5,
      0,
      Math.PI * 2
    );

    // Mengisi bentuk daun dengan warna hijau.
    ctx.fill();


    // ==================================================
    // 8. MEMBERIKAN EFEK KILAU PADA BUAH
    // ==================================================

    // Mengatur warna putih transparan untuk efek kilau.
    ctx.fillStyle = "rgba(255,255,255,0.35)";

    // Memulai jalur gambar kilau.
    ctx.beginPath();

    // Membuat lingkaran kecil sebagai efek pantulan cahaya.
    ctx.arc(-5, -5, 3, 0, Math.PI * 2);

    // Mengisi lingkaran kecil dengan warna putih transparan.
    ctx.fill();


    // ==================================================
    // 9. MENGEMBALIKAN KONDISI CANVAS
    // ==================================================

    // Mengembalikan kondisi Canvas seperti sebelum ctx.save().
    // Tujuannya agar perubahan gambar buah tidak memengaruhi
    // proses penggambaran objek lainnya.
    ctx.restore();
  }
}