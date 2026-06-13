console.log("🔥 ESTE ES MI SERVER REAL");

require("dotenv").config();
const express = require("express")
const cors = require("cors")

const ticketsRoutes = require("./routes/tickets");
const manejadorErrores = require("./middlewares/manejadorErrores");

const app = express()
app.use(cors())
app.use(express.json())
app.use("/tickets", ticketsRoutes)
app.get("/", (req, res) => {
    res.send("API viva");
  });
app.use(manejadorErrores)


const  PORT = process.env.PORT || 3000
app.listen(PORT, ()=>{
    console.log(`Servidor corriendo en puerto ${PORT}`)
}) 

