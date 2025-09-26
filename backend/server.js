const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.use(express.static(path.join(__dirname, "../frontend")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

mongoose.connect("mongodb+srv://diegogualteros:persie123@dieguito.arqtnfo.mongodb.net/formularioDB?retryWrites=true&w=majority&appName=Dieguito")
  .then(() => console.log("✅ Conectado a MongoDB Atlas"))
  .catch(err => console.error("❌ Error de conexión:", err));

const usuarioSchema = new mongoose.Schema({
  nombre: String,
  apellido: String,
  email: String,
  password: String,
  edad: Number,
  genero: String,
  telefono: String,
  ciudad: String,
  direccion: String,
  ocupacion: String
});

const Usuario = mongoose.model("usuarios", usuarioSchema);

app.post("/api/guardar", async (req, res) => {
  try {
    const nuevoUsuario = new Usuario(req.body);
    await nuevoUsuario.save();

    res.sendFile(path.join(__dirname, "../frontend/completado.html"));
  } catch (error) {
    res.sendFile(path.join(__dirname, "../frontend/error.html"));
  }
});

app.listen(3000, () => {
  console.log("🚀 Servidor corriendo en http://localhost:3000");
});
