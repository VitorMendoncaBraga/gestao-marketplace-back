import { describe, it, expect, beforeAll } from "vitest";
import supertest from "supertest";
import { app } from "../../../app.ts";

let authCookie: string[] | string;

beforeAll(async () => {
     await supertest(app).post("/users/register").send({
      name: "John Doe",
      email: "johndoe@email.com",
      password: "123456",
    });

    const loginResponse = await supertest(app).post("/users/auth").send({
      email: "johndoe@email.com",
      password: "123456",
    });

    if(!loginResponse.headers['set-cookie']){
        throw new Error('Falha ao resgatar o cookie')
    }

    authCookie = loginResponse.headers['set-cookie'];
   
    
})

describe("Product controller E2E test", () => {
  it("should be able to create a product", async () => {
    const response = await supertest(app).post('/products').set('Cookie', authCookie as string[]).send({
        title: 'title-example',
        description: 'description-example',
        price: '31000',
        situation: 'annunciated',
        categories: ["furniture"]
    })

    expect(response.status).toBe(201)
    expect(response.body).toMatchObject({
        product: expect.any(Object)
    })
    expect(response.body.product).toMatchObject({
        _id: expect.any(String)
    })
  });

  it("should be able to edit a product", async () => {
    const createReponse = await supertest(app).post('/products').set('Cookie', authCookie as string[]).send({
        title: 'title2-example',
        description: 'description-example',
        price: '31000',
        situation: 'annunciated',
        categories: ["furniture"]
    })

    expect(createReponse.status).toBe(201)

    const response = await supertest(app).put(`/product/${createReponse.body.product._id}`).set('Cookie', authCookie as string[]).send({
        title: 'title3-example',
        description: 'description-example',
        price: '20000',
        situation: 'annunciated',
        categories: ["furniture", "toy"]
    })

    expect(response.status).toBe(200)
  });
});
