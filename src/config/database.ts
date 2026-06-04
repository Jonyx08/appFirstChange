import mysql from "mysql2/promise";
import dotenv from "dotenv";
dotenv.config();

class Database {
    private static instance: Database;
    private connection: mysql.Pool;

        private constructor() {
        this.connection = mysql.createPool({
            host: process.env.DB_HOST as string,
            user: process.env.DB_USER as string,
            password: process.env.DB_PASSWORD as string,
            database: process.env.DB_NAME as string,
            port: Number(process.env.DB_PORT)
        });
    }
    //metodos
    public static getInstance(): Database {
        if (!Database.instance) {
            Database.instance = new Database();
        }
        return Database.instance;
    }

    public getConnection() {
        return this.connection;
    }
}
export default Database;