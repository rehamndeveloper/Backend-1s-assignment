const express = require("express");
const app = express();
app.use(express.json());

const products = [
  {
    id: 1,
    title: "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
    price: 109.95,
  },
  {
    id: 2,
    title: "Mens Casual Premium Slim Fit T-Shirts ",
    price: 22.3,
  },
  {
    id: 3,
    title: "Mens Cotton Jacket",
    price: 55.99,
  },
];
app.get("/", (req, res) => {
  res.send("Hello World");
});
app.get("/products", (req, res) => {
  res.json(products);
});

app.post("/addproducts", (req, res) => {
  const data = req.body;

  if (!data.id || !data.title || !data.price) {
    return res
      .status(400)
      .send({ message: "Please send complete product data" });
  }

  products.push(data);
  res.send({
    message: "message: Product added successfully",
    products: products,
  });
});


app.delete("/products/:id", (req, res) => {
  const id = req.params.id;
  let found = false;

  for (let i = 0; i < products.length; i++) {
    if (products[i].id == id) {
      products.splice(i, 1);
      found = true;
      break;
    }
  }
  if (!found) {
    return res.send({ message: "Product not found" });
  }
  res.send({
    message: "Product deleted successfully",
    products: products,
  });
});
app.put("/products/:id", (req, res)=>{
    const id = parseInt(req.params.id);
    const newTittle = req.body.title;
    const newPrice = req.body.price;
    let found = false;

    for (let i = 0; i < products.length; i++) {
        if (products[i].id === id) {
           if (newTittle) products[i].title = newTittle;
           if (newPrice) {products[i].price = newPrice;}
            
           found = true;
           res.send({
            message: "Product Updated Successfully",
            products: products[i],
           });
           break;
        }
    }
    if (!found) {
        res.send({ message: "Product Not Found"})}
});


app.listen(3000, () => {
  console.log("Server is running on 3000 port");
});
