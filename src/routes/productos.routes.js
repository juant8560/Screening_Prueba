const express = require("express");
const router = express.Router();
const productosController = require("../controllers/productos.controller");

// GET /api/productos -> Todos los activos
router.get("/", productosController.getAll);

// GET /api/productos/:id -> Por ID
router.get("/:id", productosController.getById);

// POST /api/productos -> Crear nuevo producto
router.post("/", productosController.create);

// PUT /api/productos/:id/stock -> Actualizar stock
router.put("/:id/stock", productosController.updateStock);

module.exports = router;
