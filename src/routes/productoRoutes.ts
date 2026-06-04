import { Router } from "express";
import ProductoController from "../controllers/ProductoController";
import { upload } from "../conf/multer";

const router = Router();

// router.post("/", UsuarioController.crear);
router.get("/", ProductoController.listar);
// router.get("/:id", ProductoController.obtenerPorId);
// router.put("/:id", ProductoController.actualizar); 
router.delete("/:id", ProductoController.eliminar);

router.post("/", upload.single("foto"),ProductoController.crear);

export default router;