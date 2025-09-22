import express from "express";
import { 
    getAllMoranguinhos, 
    getMoranguinhoById, 
    createMoranguinho, 
    deleteMoranguinho, 
    updateMoranguinho 
} from "../controllers/moranguinhosController.js";

const router = express.Router();

router.get("/", getAllMoranguinhos);
router.get("/:id", getMoranguinhoById);
router.post("/", createMoranguinho);
router.delete("/:id", deleteMoranguinho);
router.put("/:id", updateMoranguinho);

export default router;
