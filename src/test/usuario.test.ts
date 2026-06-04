import request from "supertest";
import app from "../app";
import {response} from "express";
import {text} from "node:stream/consumers";
import { describe, it, expect } from "@jest/globals";

describe("Pruebas CRUD Usuario", () =>{
    test("Deve de crearse un usuario", async () =>{
        const response = await request(app)
        .post("/user")
        .send({
            nombre:"Jonathan",
            email:"jonatan@gmail.com"
        });

        expect(response.status).toBe(200);
    
    expect(response.body).toHaveProperty(
        "mensaje",
        "Usuario Creado"
    );

    });

    test("Listar los usuarios", async () =>{
        const response = await request(app)
        .get("/user/leer");

        expect(response.status).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
    })
})