export default function validarTransferencia(req, res, next) {
  const { valor, contaOrigem, contaDestino } = req.body;
  const erros = [];

  if (valor === undefined) {
    erros.push("Campo valor é obrigatório");
  }

  if (contaOrigem === undefined) {
    erros.push("Campo contaOrigem é obrigatório");
  }

  if (contaDestino === undefined) {
    erros.push("Campo contaDestino é obrigatório");
  }

  if (valor !== undefined && typeof valor !== "number") {
    erros.push("Campo valor deve ser número");
  }

  if (contaOrigem !== undefined && typeof contaOrigem !== "string") {
    erros.push("Campo contaOrigem deve ser texto");
  }

  if (contaDestino !== undefined && typeof contaDestino !== "string") {
    erros.push("Campo contaDestino deve ser texto");
  }

  if (valor !== undefined && valor <= 0) {
    erros.push("Valor deve ser maior que zero");
  }

  if (
    contaOrigem !== undefined &&
    contaDestino !== undefined &&
    contaOrigem === contaDestino
  ) {
    erros.push("Conta origem e destino devem ser diferentes");
  }

  if (erros.length > 0) {
    return res.status(400).json({ erros });
  }

  next();
}