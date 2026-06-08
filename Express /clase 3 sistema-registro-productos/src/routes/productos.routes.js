import express from 'express';
import { 
    registrar_producto, 
    listar_productos, 
    buscar_productos, 
    buscar_por_categoria, 
    obtener_por_id 
} from '../controllers/producto.controller.js';

const router = express.Router();

router.post('/', registrar_producto);
router.get('/', listar_productos);
router.get('/buscar', buscar_productos); 
router.get('/categoria/:categoria', buscar_por_categoria);
router.get('/:id', obtener_por_id);

export default router;