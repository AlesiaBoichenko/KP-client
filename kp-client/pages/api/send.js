export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Метод не разрешён" });
  }

  const { email } = req.body;

  // Здесь логика отправки КП
  console.log(`Отправляем КП на: ${email}`);

  return res.status(200).json({ message: "КП отправлено" });
}
