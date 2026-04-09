export const createOrder = (req, res) => {
  const { productId } = req.query;
  res.json({ orderId: "123", paymentUrl: "https://mercadopago.com/pay/123" });
};

export const getMyOrders = (req, res) => {
  res.json([{ orderId: "123", status: "pending" }]);
};

export const getOrder = (req, res) => {
  const { orderId } = req.params;
  res.json({ orderId, status: "paid" });
};

export const mercadopagoIPN = (req, res) => {
  res.json({ message: "Pago confirmado y notificado" });
};
