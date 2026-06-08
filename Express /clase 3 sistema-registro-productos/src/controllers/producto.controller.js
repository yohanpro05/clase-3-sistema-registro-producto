import { Get_Productos, Buscar_Productos, Filtrar_Productos, Insertar_Producto } from '../services/productos.service.js';

// POST /productos
export const registrar_producto = (req, res) => {
    const { nombre, precio, stock, categoria, marca } = req.body;

    // Validaciones Obligatorias 
    if (!nombre || !categoria || !marca) {
        return res.status(400).json({ mensaje: "Datos inválidos" });
    }
    if (precio === undefined || typeof precio !== 'number' || precio <= 0) {
        return res.status(400).json({ mensaje: "Datos inválidos" });
    }
    if (stock === undefined || typeof stock !== 'number' || stock < 0) {
        return res.status(400).json({ mensaje: "Datos inválidos" });
    }

    const listaProductos = Get_Productos();
    const nuevoId = listaProductos.length > 0 ? listaProductos[listaProductos.length - 1].id + 1 : 1;

    const nuevoProducto = { id: nuevoId, nombre, precio, stock, categoria, marca };
    Insertar_Producto(nuevoProducto);

    res.status(201).json({
        mensaje: "Producto registrado con éxito",
        producto: nuevoProducto
    });
};

// GET /productos
export const listar_productos = (req, res) => {
    const consulta = Get_Productos();
    res.json(consulta);
};

// GET /productos/:id
export const obtener_por_id = (req, res) => {
    const idParam = parseInt(req.params.id);
    const listaProductos = Get_Productos();
    const consulta = listaProductos.find(p => p.id === idParam);

    if (!consulta) {
        return res.status(404).json({ mensaje: "Producto no encontrado" });
    }
    res.json(consulta);
};

// GET /productos/buscar?nombre=...
export const buscar_productos = (req, res) => {
     const { nombre } = req.query;

    if (nombre !== "" && nombre !== undefined) {
        const consulta = Buscar_Productos(nombre);
        res.status(200).json({
            mensaje: "Ok",
            data: consulta
        });
    } else {
        return res.status(400).json({
            mensaje: "Datos inválidos"
        });
    }
};

// GET /productos/categoria/:categoria
export const buscar_por_categoria = (req, res) => {
    const { categoria } = req.params;

    if (categoria !== "" && categoria !== undefined) {
        const consulta = Filtrar_Productos(categoria);
        res.status(200).json({
            mensaje: "Ok",
            data: consulta
        });
    } else {
        return res.status(400).json({
            mensaje: "Datos inválidos"
        });
    }
};