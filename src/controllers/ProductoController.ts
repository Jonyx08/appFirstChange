import { Request, Response } from "express";
import Database from "../config/database";

class ProductoController {

    public async crear(
        req: Request,
        res: Response,
    ): Promise<void> {
        try{
            const {nombre, precio} = req.body;
            const db = Database.getInstance().getConnection();
            const rutaFoto = req.file
                ? `/src/uploads/productos/${req.file.filename}`
                : null;

            await db.query(
                `
                INSERT INTO productos
                (
                    nombre,
                    precio,
                    imagen
                )
                VALUES
                (
                    ?,
                    ?,
                    ?
                )
                `,
                [
                    nombre,
                    precio,
                    rutaFoto
                ]
            );

            res.status(201).json({
                mensaje: "Usuario creado",
                foto: rutaFoto
            });
            
        } catch(error){

            res.status(500).json({
                mensaje: "Error intento",
                error
            });  
        }
    }

    public async listar(req: Request, res: Response) {
        const db = Database.getInstance().getConnection();
        const [rows] = await db.query("SELECT * FROM productos");
        
        res.json(rows);
    }

    public async eliminar(req: Request, res: Response) {
        const { id } = req.params;
        const db = Database.getInstance().getConnection();

        await db.query("DELETE FROM productos WHERE id = ?", [id]);

        res.json({ mensaje: "Usuario eliminado exitosamente" });
    }
    
}

export default new ProductoController();