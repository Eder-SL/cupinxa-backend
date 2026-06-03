const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.post("/ia", async (req, res) => {
  const { pergunta } = req.body;

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "Você é o sistema CUPINXA. Responda de forma técnica e objetiva."
          },
          {
            role: "user",
            content: pergunta
          }
        ]
      })
    });

    const data = await response.json();

    res.json({
      resposta: data.choices?.[0]?.message?.content || "Erro"
    });

  } catch (err) {
    res.json({
      resposta: "Erro ao conectar com IA"
    });
  }
});

app.listen(3000, () => {
  console.log("Servidor rodando");
});
