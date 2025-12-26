import { describe, it, expect } from "vitest";
import supertest from 'supertest'
import { app } from "../../../app.ts";

describe("User Controller E2E Test", () => {
    it('shuold be able to create a account', async () => {
        const response = await supertest(app).post('/users/register').send({
            name: 'John Doe',
            email: 'johndoe@email.com',
            password: '123456'
        })

        expect(response.status).toBe(201)
    })
    it('should be able to authenticate', async () => {
         await supertest(app).post('/users/register').send({
            name: 'John Doe',
            email: 'johndoe@email.com',
            password: '123456'
        })

        const response = await supertest(app).post('/users/auth').send({
            email: 'johndoe@email.com',
            password: '123456'
        })

        expect(response.status).toBe(200)
        expect(response.body).toMatchObject({
            token: expect.any(String)
        })
    })
})