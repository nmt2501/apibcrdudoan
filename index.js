import express from "express";
import axios from "axios";

const app = express();
const PORT = process.env.PORT || 3000;

/* ================= CONFIG ================= */

const BASE_URL = "https://dudoanbcr.onrender.com";
const TOTAL_BAN = 16;

/* ================= ROOT ================= */

app.get("/", (req, res) => {
  res.json({
    status: "ok",
    api: {
      all: "/sexy/all",
      don_le: "/sexy/c01 -> /sexy/c16"
    }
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

  } catch (err) {
    res.status(500).json({
      status: "error",
      message: err.message
    });
  }
});

/* ================= API SEXY THEO BÀN ================= */

app.get("/sexy/:ban", async (req, res) => {
  try {
    let { ban } = req.params;
    ban = ban.toLowerCase();

    // chỉ cho phép c01 -> c16
    const regex = /^c(0[1-9]|1[0-6])$/;
    if (!regex.test(ban)) {
      return res.status(400).json({
        status: "error",
        message: "Ban khong hop le (chi c01 -> c16)"
      });
    }

    const response = await axios.get(`${BASE_URL}/${ban}`);

    res.json({
      status: "success",
      ban: ban.toUpperCase(),
      thoi_gian: new Date().toISOString(),
      data: response.data
    });

  } catch (err) {
    res.status(500).json({
      status: "error",
      message: err.message
    });
  }
});

/* ================= START SERVER ================= */

app.listen(PORT, () => {
  console.log(`🔥 Sexy API running on port ${PORT}`);
});
