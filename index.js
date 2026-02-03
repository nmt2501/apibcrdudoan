import express from "express";
import axios from "axios";

const app = express();
const PORT = process.env.PORT || 3000;

/* ================= CONFIG ================= */

const BASE_URL = "https://dudoanbcr.onrender.com";
const TOTAL_BAN = 16;

/* ================= API ROOT ================= */

app.get("/", (req, res) => {
  res.json({
    status: "ok",
    api: "/sexy/all",
    total_ban: TOTAL_BAN
  });
});

/* ================= API SEXY ALL ================= */

app.get("/sexy/all", async (req, res) => {
  try {
    const requests = [];

    for (let i = 1; i <= TOTAL_BAN; i++) {
      const ban = `c${i.toString().padStart(2, "0")}`;
      requests.push(
        axios.get(`${BASE_URL}/${ban}`).then(r => ({
          ban: ban.toUpperCase(),
          ...r.data
        }))
      );
    }

    const data = await Promise.all(requests);

    res.json({
      status: "success",
      tong_ban: data.length,
      thoi_gian: new Date().toISOString(),
      sexy: data
    });

  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message
    });
  }
});

/* ================= START SERVER ================= */

app.listen(PORT, () => {
  console.log(`🔥 Sexy API running on port ${PORT}`);
});
