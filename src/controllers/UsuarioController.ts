import { Request, Response } from "express";
import Database from "../config/database";
import Usuario from "../models/Usuario";

class UsuarioController {
    // public async crear(req: Request, res: Response): Promise<any> {
    // const { nombre, email } = req.body;

    // if (!nombre || !email) {
    //     return res.status(400).json({ mensaje: "El nombre y el email son obligatorios" });
    // }

    // const usuario = new Usuario(nombre, email);
    // const db = Database.getInstance().getConnection();

    // await db.query(
    //     "INSERT INTO usuarios (nombre, email) VALUES (?, ?)",
    //     [usuario.getNombre(), usuario.getEmail()]
    // );

    // res.json({ mensaje: "Usuario creado" });
    // }

    public async crear(
        req: Request,
        res: Response,
    ): Promise<void> {
        try{
            const {nombre, email} = req.body;
            const db = Database.getInstance().getConnection();
            const rutaFoto = req.file
                ? `/src/uploads/perfiles/${req.file.filename}`
                : null;

            await db.query(
                `
                INSERT INTO usuarios
                (
                    nombre,
                    email,
                    foto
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
                    email,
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
        const [rows] = await db.query("SELECT * FROM usuarios");
        
        res.json(rows);
    }

    public async obtenerPorId(req: Request, res: Response) {
        const { id } = req.params;
        const db = Database.getInstance().getConnection();
        
        // El tipo 'any' nos ayuda a evitar errores de tipado de TypeScript con el array de MySQL2
        const [rows]: any = await db.query("SELECT * FROM usuarios WHERE id = ?", [id]);
        
        if (rows.length > 0) {
            res.json(rows[0]);
        } else {
            res.status(404).json({ mensaje: "Usuario no encontrado" });
        }
    }

    public async actualizar(req: Request, res: Response) {
        const { id } = req.params;
        const { nombre, email } = req.body;
        const db = Database.getInstance().getConnection();
        
        // Instanciamos el modelo para mantener la estructura POO
        const usuario = new Usuario(nombre, email, Number(id));

        await db.query(
            "UPDATE usuarios SET nombre = ?, email = ? WHERE id = ?",
            [usuario.getNombre(), usuario.getEmail(), usuario.getId()]
        );

        res.json({ mensaje: "Usuario actualizado exitosamente" });
    }

    public async eliminar(req: Request, res: Response) {
        const { id } = req.params;
        const db = Database.getInstance().getConnection();

        await db.query("DELETE FROM usuarios WHERE id = ?", [id]);

        res.json({ mensaje: "Usuario eliminado exitosamente" });
    }
    
}

export default new UsuarioController();