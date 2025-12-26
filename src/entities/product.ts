import { Entity } from "@/core/entity.js";
import type { Optional } from "@/types/optional.js";

export type Situation = "sold" | "annunciated";
export type Categories =
  | "furniture"
  | "toy"
  | "sport"
  | "food"
  | "clothing"
  | "electronics"
  | "beauty"
  | "cleaning"
  | "books"
  | "automotive"
  | "pet"
  | "office"
  | "garden"
  | "health";

interface IProduct {
  title: string;
  price: number;
  description: string;
  situation: Situation;
  categories: Categories[];
  createdAt: Date;
  userId: string;
}

export class Product extends Entity<IProduct> {
  get title() {
    return this.props.title;
  }

  get price() {
    return this.props.price;
  }

  get description() {
    return this.props.description;
  }

  get categories() {
    return this.props.categories;
  }

  get situation(){
    return this.props.situation
  }

  get userId(){
    return this.props.userId
  }

  set title(title: string){
    this.props.title = title
  }

  set price(price: number){
    this.props.price = price
  }

  set description(description: string){
    this.props.description = description
  }

  set situation(situation: Situation){
    this.props.situation = situation
  }

  set categories(categories: Categories[]){
    this.props.categories = categories
  }

  static create(
    {
      categories,
      description,
      price,
      situation,
      title,
      userId
    }: Optional<IProduct, "createdAt">,
    id?: string
  ) {
    return new Product(
      {
        categories,
        createdAt: new Date(),
        description,
        price,
        situation,
        title,
        userId,
      },
      id
    );
  }
}
