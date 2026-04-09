export const searchProducts = (req, res) => {
  const { q, offset, limit } = req.query;
  res.json({ query: q, offset, limit, results: [] });
};

export const getProduct = (req, res) => {
  const { id } = req.params;
  res.json({ id, name: "Producto demo", price: 100 });
};
