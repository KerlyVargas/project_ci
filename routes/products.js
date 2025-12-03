const express = require("express");
const router = express.Router();

// Simulación de una base de datos en memoria
let products = [
  { id: 1, name: "Producto 1", price: 10, sku: "SKU001" },
  { id: 2, name: "Producto 2", price: 20, sku: "SKU002" }
];

// Obtener todos los productos
router.get("/", (req, res) => {
  res.json(products);
});

// Actualizar producto
router.put("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { name, price, sku } = req.body;

  // Validación: SKU obligatorio
  if (!sku || sku.trim() === "") {
    return res.status(400).json({ error: "SKU es obligatorio" });
  }

  // Validación: SKU inválido (solo letras y números)
  const skuRegex = /^[A-Za-z0-9]+$/;

  if (!skuRegex.test(sku)) {
    return res.status(400).json({ error: "SKU inválido" });
  }

  const index = products.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Producto no encontrado" });
  }

  const updatedProduct = {
    id,
    name,
    price,
    sku,
  };

  products[index] = updatedProduct;

  res.json(updatedProduct);
});

module.exports = router;

