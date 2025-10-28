const express = require("express");
require("dotenv").config();
const itemRoutes = require("./routes/ItemsRouter");
const userRoutes = require("./routes/UserRouter");

const app = express();
app.use(express.json());
app.use(itemRoutes);
app.use(userRoutes);

app.listen(process.env.port, () => {
    console.log(`Server running on ${process.env.port}`);
});
