export default function logger(req, res, next) {
  console.log("Nova requisição:");
  console.log("Método:", req.method);
  console.log("Rota:", req.originalUrl);
  console.log("Body:", req.body);

  next();
}