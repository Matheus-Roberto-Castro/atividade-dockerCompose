const express = require("express")
const mongoose = require("mongoose")

const app = express()
app.use(express.json())

const url = process.env.MONGO_URL || "mongodb://admin:admin@127.0.0.1:27017/fatec?authSource=admin";

mongoose.connect(url)
  .then(() => console.log("Conectado ao MongoDB!"))
  .catch(err => console.error("Erro de conexão:", err));

const Aluno = mongoose.model("Aluno", {
  nome: String,
  curso: String,
  semestre: Number
})

app.post("/alunos", async (req, res) => {
  const aluno = new Aluno(req.body)
  await aluno.save()
  res.send(aluno)
})

app.get("/alunos", async (req, res) => {
  const alunos = await Aluno.find()
  res.send(alunos)
})
    

app.put("/alunos/:id", async (req, res) => {
  const aluno = await Aluno.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  )
  res.send(aluno)
})

app.delete("/alunos/:id", async (req, res) => {
  await Aluno.findByIdAndDelete(req.params.id)
  res.send({ message: "Aluno removido" })
})

app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000")
})