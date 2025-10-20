import express from "express";
import cors from "cors";
import * as controller from "./controller.js";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (_, res) => res.send("Backend works!"));
app.get("/categories", controller.getCategoryPaths);
app.get("/categories/:id", controller.getCategoryById);

app.listen(4000, () => console.log("Server running on port 4000"));
