export const auth = async (req, res) => {
  const { email } = req.body;
  // Aquí deberías buscar/crear el usuario y enviarle un código por email
  res.json({ message: `Código enviado a ${email}` });
};

export const authToken = async (req, res) => {
  const { email, code } = req.body;
  // Validar email + code y devolver token
  res.json({ token: "fake-jwt-token" });
};
