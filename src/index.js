const express = require("express");
const cors = require("cors");
const productosRoutes = require("./routes/productos.routes");

const app = express();

// Habilitar CORS si pruebas desde otro origen
app.use(cors());

// Esto permite que Express lea JSON en req.body
app.use(express.json());

app.use("/api/productos", productosRoutes);

const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));
