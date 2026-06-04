import express from "express";
import productoRoutes from "./routes/productoRoutes";
import cors from "cors";

const app = express();

app.use(express.json());
app.use(cors());
// app.use("/user", usuarioRoutes);
app.use("/user", productoRoutes);

export default app;

app.listen(3000, () => {
    console.log("Servidor corriendo en puerto 3000");
});