import request from "supertest";
import express from "express";

import validarTransferencia from "../middlewares/validarTransferencia.mjs";
import logger from "../middlewares/logger.mjs";
import verificarSaldo from "../middlewares/verificarSaldo.mjs";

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

describe("POST /transferencias", () => {
  test("deve realizar transferencia com sucesso", async () => {
    const resposta = await request(app)
      .post("/transferencias")
      .send({
        valor: 500,
        contaOrigem: "123",
        contaDestino: "456"
      });

    expect(resposta.statusCode).toBe(201);
    expect(resposta.body).toEqual({
      mensagem: "Transferencia realizada com sucesso"
    });
  });

  test("deve retornar erro ao exceder limite", async () => {
    const resposta = await request(app)
      .post("/transferencias")
      .send({
        valor: 1500,
        contaOrigem: "123",
        contaDestino: "456"
      });

    expect(resposta.statusCode).toBe(422);
    expect(resposta.body).toEqual({
      erros: ["Limite diario excedido"]
    });
  });

  test("deve retornar erro se faltar campo", async () => {
    const resposta = await request(app)
      .post("/transferencias")
      .send({
        valor: 500,
        contaOrigem: "123"
      });

    expect(resposta.statusCode).toBe(400);
    expect(resposta.body.erros).toContain(
      "Campo contaDestino é obrigatório"
    );
  });

  test("deve retornar erro se contas forem iguais", async () => {
    const resposta = await request(app)
      .post("/transferencias")
      .send({
        valor: 500,
        contaOrigem: "123",
        contaDestino: "123"
      });

    expect(resposta.statusCode).toBe(400);
    expect(resposta.body.erros).toContain(
      "Conta origem e destino devem ser diferentes"
    );
  });
});