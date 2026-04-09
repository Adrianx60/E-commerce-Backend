export const getMe = (req, res) => {
  res.json({ id: 1, email: "test@example.com", name: "Adrian" });
};

export const updateMe = (req, res) => {
  res.json({ message: "User updated", data: req.body });
};

export const updateAddress = (req, res) => {
  res.json({ message: "Address updated", address: req.body });
};
