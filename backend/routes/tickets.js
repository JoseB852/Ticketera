const express = require("express")
const router = express.Router();

const {validarTickets,   validarUpdateTickets } = require("../middlewares/validarTickets");
const {  getTickets, addTickets, updateTickets, deleteTickets} = require("../controllers/ticketsController");

router.get("/", getTickets);
router.post("/", validarTickets, addTickets);
router.put("/:id", validarUpdateTickets, updateTickets);
router.delete("/:id", deleteTickets)


module.exports = router;