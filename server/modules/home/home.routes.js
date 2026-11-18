// Importando modulos de express
import express from 'express'

// Importando la acción que quiero enrutar
import renderHome from './home.controller';

// Creando un enrutador de express
const homeRouter = express.Router();

// Enrutando Action Methods del controlador Home

// GET "/"
router.get('/', renderHome);

export default router;