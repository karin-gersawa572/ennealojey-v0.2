# EnneaLoJey (v0.1 / v0.2) — Gersawa Labs

> **Catatan Meta:** *File `README.md` ini disusun dan dirapikan oleh AI (*bukan Karin yang buat) berdasarkan hasil pembacaan seluruh isi repositori ini (termasuk kode JS, pola RegEx, koleksi mini-apps HTML, sampai file-file curhat jam 2 pagi).*

**EnneaLoJey** adalah sistem eksperimental pemetaan logika perilaku, dinamika mental (*mentalese*), dan sosiologi berbasis Enneagram dan FSNT (*Feeling, Sensing, Intuitive, Thinking*). Sistem ini telah difalsifikasi berulang kali dan diterjemahkan menjadi sintaks matematis serta kalkulator berbasis JavaScript.

> **Disclaimer:** Seluruh notasi (`cyA`, `cyB`, `#`, `b`, `Prism`, `FSNT`, dll.) serta analogi reaksi fisik/mental di dalamnya adalah hasil observasi fenomenologis dan model eksplorasi pola internal milik **Gersawa Labs**. Ini bukan klaim medis, bukan diagnosis psikologis klinis, dan masih terus berkembang.

---

## Cara Kerja Sistem (Versi Ringkas)

Kalkulator EnneaLoJey membagi 9 titik dasar ke dalam dua jalur siklus melingkar (*circular arrays*):

1. **Siklus A (`cyA`)**: `[3, 6, 9]` — Pola segitiga.
2. **Siklus B (`cyB`)**: `[4, 1, 7, 5, 8, 2]` — Pola alur dinamis.

### Anatomi Notasi
Setiap entri notasi dapat menggabungkan subtipe insting, tipe inti, pergeseran langkah, hingga pengubah (*modifiers*):

* **Insting**: `sp` (*Self-Preservation*), `sx` (*Sexual*), `so` (*Social*)
* **Core & Wing**: Angka `1`–`9`, mendukung awalan `N` (*Nature*), `E`/`e` (*Enneagram*), wing (`w`), serta tanda kegagalan fungsi atau *batsu* (`x`).
* **Operasi Siklus**: 
  * `#` : Pergeseran maju (*Integrasi / Progres*)
  * `b` : Pergeseran mundur (*Disintegrasi / Penyesuaian*)
  * Status: `r` (*Recognize*) dan `c` (*Change*)
* **Argumen Tambahan `( ... )`**:
  * **Prism (`P` / `Q`)**: Relasi antar-node (contoh: `N8PN3`, `6Qx1r`).
  * **Growth (`g` / `gb`)**: Pergeseran lanjutan dari hasil akhir (maks. 2 langkah di `cyA`, maks. 5 langkah di `cyB`).
  * **Margin (`m`)**: Cakupan pengaruh (contoh: `m13`, `mr13`).

**Contoh Input Notasi:**
```text
so8w7bN10c(N8PN3)
spN6bx7(2xP6) --- sp4bx13(6xQx2,m13) --- sx4#x13(6Qx1r,mr13) --- sp4(4QN9)
```

---

## Isi Repositori

* **`Base EnneaLoJey (v0.1).js` / `Uji Acak EnneaLoJey.js`**
  *Engine* kalkulator JavaScript (ES6) lengkap dengan *parser* RegEx modular untuk memvalidasi dan menghitung pergeseran notasi tunggal maupun rantai (`---`).
* **`RegEx EnneaLoJey (txt only).txt`**
  Pola Regular Expression murni untuk validasi sintaks dasar.
* **`Dokumentasi aja/`**
  Arsip catatan kerja mentah (*raw brain dump*), konsep **FSNT Lengkap**, catatan fenomena *Countertype*, hingga refleksi jujur proses pembuatan sistem ini.
* **`Jika mengikuti tren sekarang/`**
  Eksperimen penerapan notasi EnneaLoJey untuk membedah lirik lagu dan karya pop-culture.
* **`HTML yang mungkin mempermudah hidup kalian/`**
  Kumpulan *mini-apps* mandiri berbasis web (*client-side* & OPFS/IndexedDB) yang dibuat untuk mempermudah pekerjaan harian (Konverter Audio MP3 44.1kHz & OPUS, Kompresor Foto 1920p, *LogBook Maximalist*, *DSL Shorthand Parser*, *AES-256 HTML Encryptor*, dll.).

---

## Menjalankan Kode Kalkulator

Jalankan file `.js` menggunakan **Node.js** atau langsung di konsol *browser*:

```javascript
const calc = new EnneaLoJeyCalculator();

// Membedah dan menghitung notasi
const hasil = calc.parseNotation("so8w7bN10c(N8PN3)");
console.log(JSON.stringify(hasil, null, 2));
```

---

## Lisensi & Aturan Main

* **Logika & Sistem EnneaLoJey**: **100% Bebas Digunakan** (*Open Knowledge*). Silakan dipelajari, diuji, difalsifikasi, atau dimodifikasi.
* **Kredit**: Jika membahas, mengutip, atau memakai sistem ini sebagai bahan konten (*reaction*, ulasan, penelitian), cukup sertakan kredit dan tautan ke repositori **Gersawa Labs**.
* **Karya Fiksi & Audio (*AndFeel Code*)**: Cerita original maupun aset musik yang berada di bawah label **AndFeel Code** memiliki hak cipta tersendiri dan tidak diperbolehkan untuk disalin secara mentah tanpa izin.

---

*Arsip oleh **Gersawa Labs** (2026) — Dirangkum dengan bantuan AI.*
