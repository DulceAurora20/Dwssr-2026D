//Importando modulos de express
import express from 'express';

import getUsers from './users.controller';

// Creand0 un enrutador de express
const UserRouter = express.Router();

// Enrutando GET "/users"
router.get("/", getUsers);

export default router;