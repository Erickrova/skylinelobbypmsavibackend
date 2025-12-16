import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config();
const app = express();

app.use(express.json());

app.all(/^\/api\/lobbypms\/(.+)/, async (req, res) => {
  try {
    const endpoint = req.params[0]; // captura todo

    const url = new URL(
      `https://api.lobbypms.com/api/v1/${endpoint}`
    );

    // query params
    Object.entries(req.query).forEach(([key, value]) => {
      url.searchParams.append(key, value);
    });

    // token
    url.searchParams.append(
      "api_token",
      process.env.LOBBYPMS_TOKEN
    );

    const options = {
      method: req.method,
      headers: {
        "Content-Type": "application/json"
      }
    };

    if (!["GET", "HEAD"].includes(req.method)) {
      options.body = JSON.stringify(req.body);
    }

    const response = await fetch(url.toString(), options);
    const data = await response.json();

    res.status(response.status).json(data);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "LobbyPMS proxy error" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
