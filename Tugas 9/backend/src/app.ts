
import { Hono } from "hono";

const app = new Hono();

// Tipe data inventaris
type BarangInventaris = {
    id: number;
    nama: string;
    kategori: string;
    jumlah: number;
    kondisi: string;
    lokasi: string;
};

// Koleksi data inventaris laboratorium
const inventaris: BarangInventaris[] = [
    {
        id: 1,
        nama: "Komputer",
        kategori: "Perangkat Komputer",
        jumlah: 20,
        kondisi: "Baik",
        lokasi: "Laboratorium Komputer"
    },
    {
        id: 2,
        nama: "Proyektor",
        kategori: "Perangkat Presentasi",
        jumlah: 3,
        kondisi: "Baik",
        lokasi: "Ruang Kelas"
    },
    {
        id: 3,
        nama: "Switch",
        kategori: "Perangkat Jaringan",
        jumlah: 5,
        kondisi: "Baik",
        lokasi: "Laboratorium Jaringan"
    },
    {
        id: 4,
        nama: "Router",
        kategori: "Perangkat Jaringan",
        jumlah: 4,
        kondisi: "Baik",
        lokasi: "Laboratorium Jaringan"
    }
];

// Endpoint GET semua inventaris
app.get("/api/inventaris", (c) => {
    return c.json({
        pesan: "Berhasil mengambil data inventaris",
        data: inventaris
    });
});

// Endpoint GET detail inventaris berdasarkan ID
app.get("/api/inventaris/:id", (c) => {
    const id = Number(c.req.param("id"));

    const barang = inventaris.find(
        (item) => item.id === id
    );

    if (!barang) {
        return c.json(
            {
                pesan: "Data inventaris tidak ditemukan"
            },
            404
        );
    }

    return c.json({
        pesan: "Berhasil mengambil detail inventaris",
        data: barang
    });
});

// Endpoint POST menambahkan inventaris baru
app.post("/api/inventaris", async (c) => {
    const body = await c.req.json< Omit<BarangInventaris, "id"> >();

    const barangBaru: BarangInventaris = {
        id: inventaris.length > 0
            ? Math.max(...inventaris.map((item) => item.id)) + 1
            : 1,
        nama: body.nama,
        kategori: body.kategori,
        jumlah: body.jumlah,
        kondisi: body.kondisi,
        lokasi: body.lokasi
    };

    inventaris.push(barangBaru);

    return c.json(
        {
            pesan: "Inventaris berhasil ditambahkan",
            data: barangBaru
        },
        201
    );
});

// Export aplikasi
export default app;
