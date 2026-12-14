# EnneaLoJey & AndFeel Code (v0.2) — Gersawa Labs

> **Catatan Meta:** *File `README.md` ini disusun dan dirapikan oleh AI (*bukan Karin yang buat) berdasarkan pembacaan seluruh isi repositori ini (termasuk kode JS terbaru, pola RegEx, koleksi mini-apps HTML, sampai file-file curhat jam 2 pagi).*

**EnneaLoJey** (beserta *engine* terbarunya, **AndFeel Code**) adalah sistem eksperimental pemetaan logika perilaku, dinamika mental (*mentalese*), dan sosiologi berbasis Enneagram dan SFTN (*Sensing, Feeling, Thinking, Intuitive*). Sistem ini telah difalsifikasi berulang kali dan diterjemahkan menjadi sintaks matematis serta kalkulator evaluasi berbasis JavaScript.

> **Disclaimer:** Seluruh notasi (`cyA`, `cyB`, `#`, `b`, `Prism`, `SFTN`, dll.) serta analogi reaksi fisik/mental di dalamnya adalah hasil observasi fenomenologis dan model eksplorasi pola internal milik **Gersawa Labs**. Ini bukan klaim medis, bukan diagnosis psikologis klinis, dan masih terus berkembang.

---

## Cara Kerja Sistem (Versi Ringkas)

Kalkulator membagi 9 titik dasar ke dalam dua jalur siklus melingkar (*circular arrays*) beserta batas maksimal langkah perputarannya:

1. **Siklus A (`cyA`)**: `[3, 6, 9]` — Pola segitiga (maks. **10** langkah).
2. **Siklus B (`cyB`)**: `[4, 1, 7, 5, 8, 2]` — Pola alur dinamis (maks. **19** langkah).

### Anatomi Notasi & *Actor Tags*
Setiap baris dapat diawali dengan **Label Aktor / Konteks** (mendukung multi-bahasa seperti Indonesia, Inggris, Jepang, Korea, maupun kutipan dialog) yang dipisahkan spasi sebelum sintaks notasi:

* **Actor Tag (Opsional)**: Contoh: `Jamal`, `Boku&wo&kiitekure`, `まだ行こう`, `끝까지 가보자`, atau `'WOOO!!'`.
* **Insting**: `sp` (*Self-Preservation*), `sx` (*Sexual*), `so` (*Social*). Otomatis mendeteksi indikator *Countertype* (`CTYPD`) untuk `so8`, `so9`, `sx1`, `sp2`, `sp3`, `sp4`, `sx5`, `sx6`, dan `so7`.
* **Core & Wing**: Angka `1`–`9`, mendukung awalan `N` (*Nature*) atau default ke `E` (*Enneagram*), wing (`w`) yang bersebelahan, serta tanda *batsu* (`x`).
* **Operasi Siklus**:
  * `#` : Pergeseran maju (*Integrasi / Progres*).
  * `b` : Pergeseran mundur (*Disintegrasi / Penyesuaian*).
  * Status: `r` (*recognizing*), `c` (*changing*), atau *neutral*.
* **Argumen Tambahan `( ... )`**:
  * **Prism (`P` / `Q`)**: Relasi antar-node yang wajib berada dalam satu kelompok triad yang sama (`378`, `126`, atau `459`), contoh: `3PxN8r`, `N8QN3c`. Mendukung penulisan ringkas langsung di depan seperti `Jamal_udin 3Qx7`.
  * **Growth (`g` / `gb`)**: Pergeseran lanjutan 1–5 langkah dari hasil akhir (contoh: `g1r`, `gb2`). Dapat ditulis ringkas menempel pada tipe dasar (contoh: `sx9g1`).
  * **Margin Difficulty (`m`)**: Skala tingkat kesulitan/cakupan `m1` hingga `m10`.
  * **Skala SFTN (`s`)**: Nilai `0`–`100` (default `100`) untuk menentukan kecenderungan fungsi: `0` = `S`, `1–49` = `F`, `50–99` = `T`, `100` = `N`.
* **Sequence Pipeline (`---`)**: Merangkai beberapa evaluasi notasi secara berurutan dari `START` hingga `FINISH?`.

**Contoh Input Notasi:**
```text
so7wxN8xbN4c(3PxN8r,g1r,s79,m8) --- sx8#2 --- Jamal sx8b2
まだ行こう sp9wxN8c(4QN9c)
'NJIRR, cepet bgt tangannya!?' sx8(8PN3) --- ALL&PERFECT sx8(8QN3c) --- 'WOOO!!' sx8#4c(N8QN3c)
```

---

## Isi Repositori

* **`Base EnneaLoJey (v0.1).js` / `AndFeel Code.js`**
  *Engine* kalkulator JavaScript (ES6) dengan fungsi evaluator utama `idAak(expr, defaultS)` untuk memvalidasi dan menghitung pergeseran notasi tunggal, *actor tag*, maupun alur rantai (`---`).
* **`RegEx EnneaLoJey (txt only).txt`**
  Pola Regular Expression murni untuk validasi sintaks dasar.
* **`Dokumentasi aja/`**
  Arsip catatan kerja mentah (*raw brain dump*), konsep **FSNT/SFTN Lengkap**, catatan fenomena *Countertype*, prinsip efisiensi *Occam's Razor* dalam penulisan notasi, hingga refleksi jujur proses pembuatan sistem ini.
* **`Jika mengikuti tren sekarang/`**
  Eksperimen penerapan notasi EnneaLoJey untuk membedah lirik lagu dan karya *pop-culture*.
* **`HTML yang mungkin mempermudah hidup kalian/`**
  Kumpulan *mini-apps* mandiri berbasis web (*client-side* & OPFS/IndexedDB) yang dibuat untuk mempermudah pekerjaan harian (Konverter Audio MP3 44.1kHz & OPUS, Kompresor Foto 1920p, *LogBook Maximalist*, *DSL Shorthand Parser*, *AES-256 HTML Encryptor*, dll.).

---

## Menjalankan Kode Kalkulator

Jalankan file `.js` menggunakan **Node.js** atau langsung di konsol *browser* menggunakan fungsi `idAak()`:

```javascript
// Evaluasi rantai (sequence pipeline) dengan aktor & modifier lengkap
const hasilRantai = idAak("so7wxN8xbN4c(3PxN8r,g1r,s79,m8) --- sx8#2 --- Jamal sx8b2");
console.log(hasilRantai);

// Evaluasi tunggal dengan actor tag bahasa Jepang
const hasilTunggal = idAak("まだ行こう sp9wxN8c(4QN9c)");
console.log(hasilTunggal);
```

---

## Lisensi & Aturan Main

* **Logika & Sistem EnneaLoJey**: **100% Bebas Digunakan** (*Open Knowledge*). Silakan dipelajari, diuji, difalsifikasi, atau dimodifikasi.
* **Kredit**: Jika membahas, mengutip, atau memakai sistem ini sebagai bahan konten (*reaction*, ulasan, penelitian), cukup sertakan kredit dan tautan ke repositori **Gersawa Labs**.
* **Karya Fiksi & Audio (*AndFeel Code*)**: Cerita original maupun aset musik yang berada di bawah label **AndFeel Code** memiliki hak cipta tersendiri dan tidak diperbolehkan untuk disalin secara mentah tanpa izin.

---

*Arsip oleh **Gersawa Labs** (2026) — Dirangkum dengan bantuan AI.*
