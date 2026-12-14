
import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    app: "Aurora IA",
    status: "Servidor funcionando"
  });
});

app.get("/health", (req, res) => {
  res.json({ online: true });
});

app.post("/chat", async (req, res) => {
  const { message, character, mode } = req.body;

  if (!message || typeof message !== "string") {
    return res.status(400).json({
      error: "Mensagem inválida"
    });
  }

  res.status(503).json({
    error: "IA ainda não configurada",
    message: "A conexão com o serviço de IA será ativada depois."
  });
});

app.listen(PORT, () => {
  console.log(`Aurora IA online na porta ${PORT}`);
});
