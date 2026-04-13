import mongoose from "mongoose";
import { faker } from "@faker-js/faker";
import { storemodel } from "../models/store.js";
import { productModel } from "../models/product.js";

const MONGO_URI = "mongodb+srv://hardikuser:uiBPVlogYFSjfnmz@cluster0.hxdwgai.mongodb.net/?appName=Cluster0";

const seedDatabase = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Database connected");

    await storemodel.deleteMany({});
    await productModel.deleteMany({});
    console.log("Old data removed");

    const stores = [];

    for (let i = 0; i < 5; i++) {
      const storeName = faker.company.name();

      const store = await storemodel.create({
        name: storeName,
        slug:
          faker.helpers.slugify(storeName).toLowerCase() +
          "-" +
          faker.string.alphanumeric(4).toLowerCase(),
      });

      stores.push(store);
    }

    console.log(`${stores.length} stores created`);

    const products = [];

    for (const store of stores) {
      for (let i = 0; i < 120; i++) {
        products.push({
          name: faker.commerce.productName(),
          price: Number(faker.commerce.price({ min: 100, max: 10000 })),
          imageUrl: faker.image.urlPicsumPhotos(),
          store: store._id,
        });
      }
    }

    await productModel.insertMany(products);

    console.log(`${products.length} products created`);
    console.log("Seeding completed successfully");

    process.exit(0);
  } catch (error) {
    console.error("Error while seeding database:", error);
    process.exit(1);
  }
};

seedDatabase();