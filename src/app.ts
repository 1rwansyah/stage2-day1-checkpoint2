import express from "express";
import productRoute from "./routes/product-route";
import orderRoute from "./routes/order-route";

const app = express();
const port = 12345;

app.use(express.json());

app.use("/api/v1/products", productRoute);
app.use("/api/v1/orders", orderRoute);

app.listen(port, () => {
  console.log(` Server is running on port ${port}`);
});
