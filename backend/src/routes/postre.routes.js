import { Router } from "express";
import { PostreController } from "../controllers/postre.controller.js";
import { upload } from '../config/multer.js'; 
import { verifyToken } from '../middlewares/verifyToken.js'; // 1. Importa tu middleware

const router = Router();

// --- Rutas Públicas (Cualquier usuario puede ver los postres) ---
router.get("/", PostreController.getPostres);
router.get("/:id", PostreController.getPostresById);

// --- Rutas Protegidas (Exigen que el usuario esté logueado con JWT) ---

// Para crear: primero sube la imagen con multer, luego verifica el token y finalmente ejecuta el controlador
router.post("/", upload.single('imagen'), verifyToken, PostreController.createPostre);

// Para actualizar: multer procesa la imagen, verifica el token y ejecuta el controlador
router.put("/:id", upload.single('imagen'), verifyToken, PostreController.updatePostre);

// Para eliminar: verifica el token y luego elimina el registro
router.delete("/:id", verifyToken, PostreController.deletePostre);

export default router;