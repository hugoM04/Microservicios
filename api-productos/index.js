const express = require('express');
const cors = require('cors');
const pool = require('./db');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

/* Ruta de prueba */
app.get("/", (req, res) => {
    res.send("API de Productos funcionando");
});

/* Obtener todos los productos */
app.get("/productos", async (req, res) => {
    try {
        const resultado = await pool.query(
            "SELECT * FROM productos ORDER BY id"
        );
        res.json(resultado.rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error al obtener productos" });
    }
});

/* Obtener un producto por ID */
app.get("/productos/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const resultado = await pool.query(
            "SELECT * FROM productos WHERE id = $1",
            [id]
        );

        res.json(resultado.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error al obtener producto" });
    }
});

/* Agregar producto */
app.post("/productos", async (req, res) => {
    try {
        const { nombre, precio } = req.body;

        const resultado = await pool.query(
            `INSERT INTO productos (nombre, precio)
             VALUES ($1, $2)
             RETURNING *`,
            [nombre, precio]
        );

        res.status(201).json(resultado.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error al insertar producto" });
    }
});

/* Actualizar producto */
app.put("/productos/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, precio } = req.body;

        const resultado = await pool.query(
            `UPDATE productos
             SET nombre = $1,
                 precio = $2
             WHERE id = $3
             RETURNING *`,
            [nombre, precio, id]
        );

        res.json(resultado.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error al actualizar producto" });
    }
});

/* Eliminar producto */
app.delete("/productos/:id", async (req, res) => {
    try {
        const { id } = req.params;

        await pool.query(
            "DELETE FROM productos WHERE id = $1",
            [id]
        );

        res.json({ mensaje: "Producto eliminado correctamente" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error al eliminar producto" });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
