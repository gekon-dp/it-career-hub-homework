import sequelize from "./db.js";

import Product from "./models/Product.js";
import Category from "./models/Category.js";

try {
  await sequelize.authenticate();
  Category.hasMany(Product, {
    // hasMany - One-to-Many
    foreignKey: "categoryId",
    as: "products",
  });
  Product.belongsTo(Category, {
    foreignKey: "categoryId",
    as: "category",
  });
  // await sequelize.sync({alter: true});
  // await Category.create({
  //     name: "Electronics"
  // });
  // await Category.sync();
  // await Product.sync({alter: true});
  // const product = await Product.create({
  //     name: "Monitor",
  //     price: 250,
  //     stock: 15,
  //     categoryId: 1
  // });
  // console.log(product);
  // await Product.bulkCreate([
  //     {name: "Keyboard", price: 50, stock: 30},
  //     {name: "Mouse", price: 10, stock: 50},
  // ]);
  // console.log(await Product.findAll({
  //     raw: true
  // })); // SELECT * FROM products;
  // const product = await Product.findByPk(1, {
  //     raw: true
  // });
  // console.log(product);
  // const product = await Product.findOne({
  //     where: {
  //         name: "Monitor"
  //     },
  //     raw: true
  // });
  // console.log(product);
  // await Product.update({
  //     price: 850,
  //     stock: 20
  // }, {
  //     where: {
  //         id: 1
  //     }
  // })
  // await Product.destroy({
  //     where: {
  //         id: 4
  //     }
  // })
  // const products = await Product.findAll({
  //     raw: true,
  //     include: {
  //         model: Category,
  //         as: "category"
  //     }
  // });
  // console.log(products);
  const categories = await Category.findAll({
    raw: true,
    include: {
      model: Product,
      as: "products",
    },
  });
  console.log(categories);
  console.log("Database connected successfully");
} catch (error) {
  console.error(error);
}
// finally {
//     await sequelize.close();
// }
