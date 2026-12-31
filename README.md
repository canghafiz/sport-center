# Sport Center

Game desktop 3D untuk membangun pusat sepak bola dan futsal sendiri: stadion, GOR, ruang ganti, kafe, sampai halaman.

![Stadion](tangkapan/stadion.jpg)

## Unduh

Ambil `Sport-Center-Setup-1.1.0.exe` di halaman [Releases](../../releases/latest), lalu jalankan. Untuk Windows 10 atau 11 (64-bit).

Installer ini belum bertanda tangan digital, jadi Windows bisa menampilkan peringatan "Windows protected your PC". Pilih **More info**, lalu **Run anyway**.

## Baru di 1.1.0

- Tampilan, layar pembuka, dan logo baru, lengkap dengan musik dan suara
- Tribun menempel otomatis saat didekatkan, termasuk di sudut, dan tetap bisa diubah satu per satu
- Lorong penonton, terowongan pemain, dan enam bentuk tangga keluar, termasuk eskalator
- Ruang ganti, toko, kios, dan pos satpam dengan banyak pilihan isi
- Delapan model bus dan dua mobil yang warnanya bisa diganti
- Rumah dan gedung yang berbeda di delapan dunia

## Isi game

- Bangun dinding, ruangan, pintu, jendela, lantai, dan atap, atau taruh ruangan dan bangunan yang sudah jadi
- Tribun satu sampai tiga tingkat, 16 jenis atap tribun, dan sekitar 50 pola kursi
- Rakit logo klub sendiri atau unggah gambar, lalu pasang di tribun, lapangan, papan skor, bus, dan bendera
- Satu berkas simpanan untuk tiap pemilik klub
- Waktu pagi, siang, sore, dan malam, serta mode jalan-jalan

![Pantai](tangkapan/pantai.jpg)
![Kota di malam hari](tangkapan/kota.jpg)

Pertandingan dan musim belum ada.

## Menjalankan dari kode sumber

Perlu Node.js dan Bash (di Windows, Git Bash).

```bash
npm install
bash rakit.sh
npm start
```

Model rumah dan gedung di sekitar lahan hanya ada di installer karena lisensinya tidak mengizinkan berkasnya dibagikan. Dari kode sumber, game memakai rumah sederhana sebagai gantinya.

## Sumber bahan

Lihat [KREDIT.txt](KREDIT.txt). Semua klub dan sponsor di game ini rekaan.
