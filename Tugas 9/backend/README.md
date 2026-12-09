# REST API Inventaris Laboratorium

Project ini merupakan tugas praktikum Pemrograman Web menggunakan Hono dan Node.js untuk membangun REST API sederhana dalam pengelolaan data inventaris laboratorium.

## Teknologi yang Digunakan

- Node.js
- Hono
- TypeScript
- REST Client (Visual Studio Code) untuk pengujian API

## Struktur Data Inventaris

Setiap barang memiliki atribut:

| Atribut | Keterangan |
|---|---|
| id | Identitas unik barang |
| nama | Nama barang |
| kategori | Kategori barang |
| jumlah | Jumlah barang |
| kondisi | Kondisi barang |
| lokasi | Lokasi penyimpanan barang |

Data awal terdiri dari empat barang:

1. Komputer
2. Proyektor
3. Switch
4. Router

## Daftar Endpoint API

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/api/inventaris` | Menampilkan seluruh inventaris |
| GET | `/api/inventaris/:id` | Menampilkan inventaris berdasarkan ID |
| POST | `/api/inventaris` | Menambahkan inventaris baru |

## Cara Menjalankan Project

1. Buka terminal dan masuk ke direktori backend.
2. Instal dependencies:

```bash
npm install
```

3. Jalankan server:

```bash
npm run dev
```

4. Server berjalan pada alamat:

```text
http://localhost:3000
```

## Pengujian API

Pengujian API dilakukan menggunakan ekstensi REST Client pada Visual Studio Code.

File pengujian yang digunakan adalah `inventaris.http` yang berada di dalam direktori backend.

Pengujian dilakukan dengan beberapa skenario berikut:

| No. | Pengujian | Hasil yang Diharapkan |
|---|---|---|
| 1 | GET seluruh inventaris | 200 OK |
| 2 | GET inventaris ID 5 sebelum ditambahkan | 404 Not Found |
| 3 | POST menambahkan inventaris Laptop | 201 Created |
| 4 | GET inventaris ID 99 | 404 Not Found |
| 5 | GET inventaris ID 5 setelah ditambahkan | 200 OK |

### Contoh Data yang Ditambahkan

```json
{
  "nama": "Laptop",
  "kategori": "Perangkat Komputer",
  "jumlah": 10,
  "kondisi": "Baik",
  "lokasi": "Laboratorium Komputer"
}
```

### Contoh Respons Berhasil

Ketika data Laptop berhasil ditambahkan, server memberikan respons HTTP `201 Created` dengan data inventaris baru dan ID 5.

Ketika data dengan ID 5 diminta kembali setelah penambahan, server memberikan respons HTTP `200 OK`.

Apabila data dengan ID yang diminta tidak ditemukan, server memberikan respons HTTP `404 Not Found`.

## Catatan

Data inventaris disimpan sementara menggunakan array di dalam aplikasi (*in-memory*), bukan database permanen.

Data yang ditambahkan melalui POST hanya tersedia selama server berjalan. Ketika server dimulai ulang, data akan kembali ke empat data awal yang telah didefinisikan di dalam aplikasi.

## Kesimpulan

REST API Inventaris Laboratorium berhasil dibuat menggunakan Hono dan Node.js dengan tiga endpoint utama, yaitu GET seluruh inventaris, GET berdasarkan ID, dan POST untuk menambahkan data baru.

Seluruh endpoint telah diuji menggunakan REST Client dan memberikan respons sesuai dengan fungsinya.