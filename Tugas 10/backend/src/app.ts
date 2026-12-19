import { Hono } from "hono";
import { z } from "zod";
import { zValidator } from "@hono/zod-validator";

const app = new Hono();

// Skema validasi pendaftaran akun
const registerSchema = z.object({
    nama: z.string().min(3, "Nama minimal 3 karakter"),

    email: z.string().email("Format email tidak valid"),

    password: z.string().min(8, "Password minimal 8 karakter"),

    umur: z.number().min(17, "Umur minimal 17 tahun")
});

// Endpoint POST pendaftaran akun
app.post(
    "/api/auth/register",
    zValidator("json", registerSchema, (result, c) => {
        if (!result.success) {
            const errors = result.error.issues.map((issue) => ({
                field: issue.path.join("."),
                message: issue.message
            }));

            return c.json(
                {
                    pesan: "Validasi gagal",
                    errors: errors
                },
                400
            );
        }
    }),
    (c) => {
        const data = c.req.valid("json");

        return c.json(
            {
                pesan: "Pendaftaran berhasil",
                data: {
                    nama: data.nama,
                    email: data.email,
                    umur: data.umur
                }
            },
            201
        );
    }
);

export default app;