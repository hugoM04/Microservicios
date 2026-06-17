const express = require('express');
const cors = require('cors');
const pool = require('./db');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

/* Ruta de prueba */
app.get("/", (req, res) => {
    res.send("API de Personas funcionando");
});

/* Obtener todas las personas */
app.get("/personas", async (req, res) => {
    try {
        const resultado = await pool.query(
            "SELECT * FROM personas ORDER BY id"
        );
        res.json(resultado.rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error al obtener personas" });
    }
});

/* Obtener una persona por ID */
app.get("/personas/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const resultado = await pool.query(
            "SELECT * FROM personas WHERE id = $1",
            [id]
        );
        res.json(resultado.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error al obtener la persona" });
    }
});

/* Agregar persona */
app.post("/personas", async (req, res) => {
    try {
        const {
            nombre,
            apellido_paterno,
            apellido_materno
        } = req.body;

        const resultado = await pool.query(
            `INSERT INTO personas
            (nombre, apellido_paterno, apellido_materno)
            VALUES ($1, $2, $3)
            RETURNING *`,
            [nombre, apellido_paterno, apellido_materno]
        );

        res.status(201).json(resultado.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error al insertar persona" });
    }
});

/* Actualizar persona */
app.put("/personas/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const {
            nombre,
            apellido_paterno,
            apellido_materno
        } = req.body;

        const resultado = await pool.query(
            `UPDATE personas
             SET nombre = $1,
                 apellido_paterno = $2,
                 apellido_materno = $3
             WHERE id = $4
             RETURNING *`,
            [nombre, apellido_paterno, apellido_materno, id]
        );

        res.json(resultado.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error al actualizar persona" });
    }
});

/* Eliminar persona */
app.delete("/personas/:id", async (req, res) => {
    try {
        const { id } = req.params;

        await pool.query(
            "DELETE FROM personas WHERE id = $1",
            [id]
        );

        res.json({ mensaje: "Persona eliminada correctamente" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error al eliminar persona" });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
