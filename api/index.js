
export default function handler(req, res) {
  res.setHeader("Content-Type", "application/json");

  res.status(200).json({
    success: true,
    message: "MUBA SHOP API is running!",
    app: "MUBA SHOP",
    version: "1.0.0"
  });
}
