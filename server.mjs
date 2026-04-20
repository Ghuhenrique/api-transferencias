import express from "express";

import validarTransferencia from "./middlewares/validarTransferencia.mjs";
import logger from "./middlewares/logger.mjs";
import verificarSaldo from "./middlewares/verificarSaldo.mjs";

const app = express();

app.use(express.json());

app.post(
  "/transferencias",
  validarTransferencia,
  logger,
  verificarSaldo,
  (req, res) => {
    res.status(201).json({
      mensagem: "Transferencia realizada com sucesso"
    });
  }
);

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});