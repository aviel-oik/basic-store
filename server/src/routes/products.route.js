import { Router } from "express";
import fs from "fs/promises";

const router = Router();

router.get("/", async (req, res) => {
    const result = await fs.readFile("../server/database/products.json", "utf-8");
    const products = JSON.parse(result);
    res.json(products);
})

export default router;