import { randomUUID } from "crypto";
import { Product } from "../product.js";
import {faker} from '@faker-js/faker'
export function makeProduct(props: Partial<Product>, id?: string){
    return Product.create({
        title: props.title ?? faker.lorem.word(),
        description: props.description ?? faker.lorem.text(),
        price: props.price ?? faker.number.float(),
        situation: props.situation ?? "annunciated",
        categories: props.categories ?? ["electronics", "furniture"],
        userId: props.userId ?? randomUUID(),
    }, id)
}