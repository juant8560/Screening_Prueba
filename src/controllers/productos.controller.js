const db = require("../firebase");
const apiResponse = require("../utils/apiResponse");

// GET todos los productos activos //
exports.getAll = async (req, res) => {
  try {
    const snapshot = await db.collection("productos").where("activo", "==", true).get();
    const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json(apiResponse(true, "", [], data));
  } catch (error) {
    res.status(500).json(apiResponse(false, "Error al obtener productos", [error.message]));
  }
};

// GET producto por ID //
exports.getById = async (req, res) => {
  try {
    const doc = await db.collection("productos").doc(req.params.id).get();
    if (!doc.exists) {
      return res.status(404).json(apiResponse(false, "Producto no encontrado", ["No existe un producto con el ID especificado"]));
    }
    res.json(apiResponse(true, "", [], { id: doc.id, ...doc.data() }));
  } catch (error) {
    res.status(500).json(apiResponse(false, "Error al obtener producto", [error.message]));
  }
};

// POST crear nuevo producto //
exports.create = async (req, res) => {
  const { nombre, precio, stock } = req.body;
  const errors = [];
  if (!nombre || nombre.length < 3) errors.push("El nombre debe tener al menos 3 caracteres");
  if (!precio || precio <= 0) errors.push("El precio debe ser mayor a 0");
  if (stock < 0) errors.push("El stock debe ser mayor o igual a 0");
  if (errors.length) return res.status(400).json(apiResponse(false, "Error de validación", errors));

  try {
    const newProducto = {
      nombre,
      precio,
      stock,
      activo: true,
      fechaCreacion: new Date().toISOString()
    };
    const docRef = await db.collection("productos").add(newProducto);
    res.status(201).json(apiResponse(true, "Producto creado exitosamente", [], { id: docRef.id, ...newProducto }));
  } catch (error) {
    res.status(500).json(apiResponse(false, "Error al crear producto", [error.message]));
  }
};

// PUT actualizar stock //
exports.updateStock = async (req, res) => {
  const { cantidad } = req.body;
  try {
    const docRef = db.collection("productos").doc(req.params.id);
    const doc = await docRef.get();
    if (!doc.exists) return res.status(404).json(apiResponse(false, "Producto no encontrado", ["No existe un producto con el ID especificado"]));

    await docRef.update({ stock: cantidad });
    const updated = await docRef.get();
    res.json(apiResponse(true, "Stock actualizado", [], { id: updated.id, ...updated.data() }));
  } catch (error) {
    res.status(500).json(apiResponse(false, "Error al actualizar stock", [error.message]));
  }
};
