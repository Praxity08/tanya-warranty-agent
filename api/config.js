// Hands the page Bolna's browser-safe "pk_" widget key. Never put a secret "bn-" key here.
module.exports = (req, res) => {
  const key = (process.env.BOLNA_PUBLIC_KEY || "").trim();
  res.setHeader("Cache-Control", "no-store");
  if (!key.startsWith("pk_")) return res.status(503).json({ error: "not_configured" });
  res.status(200).json({ publicKey: key });
};
