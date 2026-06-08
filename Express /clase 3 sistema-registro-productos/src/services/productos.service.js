import { productos } from '../data/producto.data.js';

export const Get_Productos = () => {
    return productos;
};

export const Buscar_Productos = (nombre) => {
    return productos.filter(p => p.nombre.toLowerCase().includes(nombre.toLowerCase()));
};

export const Filtrar_Productos = (categoria) => {
    return productos.filter(p => p.categoria.toLowerCase() === categoria.toLowerCase());
};

export const Insertar_Producto = (nuevoProducto) => {
    productos.push(nuevoProducto);
    return nuevoProducto;
};