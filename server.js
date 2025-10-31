import express from "express";
import cors from "cors";
import bodyParser from "body-parser";

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

// Simple contact API
app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body;
  console.log("📩 New Message:", { name, email, message });
  res.json({ message: `Thanks ${name}, your message was received successfully!` });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
