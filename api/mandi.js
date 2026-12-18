const NAMES = {
  potato: "Potato", onion: "Onion", tomato: "Tomato",
  wheat: "Wheat", rice: "Paddy(Dhan)(Common)", soy: "Soyabean"
};
const RESOURCE = "9ef84268-d588-465a-a308-a864a43d0070";
const STATE = "Uttar Pradesh";

module.exports = async (req, res) => {
  const key = process.env.DATA_GOV_API_KEY;
  if (!key) return res.status(500).json({ error: "DATA_GOV_API_KEY set nahi hai (Vercel Environment Variables)" });

  const { crop } = req.query;
  const commodity = NAMES[crop];
  if (!commodity) return res.status(400).json({ error: "Galat crop" });

  const p = new URLSearchParams({
    "api-key": key, format: "json", limit: "500",
    "filters[commodity]": commodity,
    "filters[state.keyword]": STATE
  });

  try {
    const r = await fetch(`https://api.data.gov.in/resource/${RESOURCE}?${p}`);
    const j = await r.json();
    if (!r.ok) return res.status(502).json({ error: j.message || j.error || "data.gov.in error" });
    res.setHeader("Cache-Control", "s-maxage=300, stale-while-revalidate");
    const records = Array.isArray(j.records) ? j.records.filter(record => record.state === STATE) : [];
    res.status(200).json({ records, updated: j.updated_date || null });
  } catch (e) {
    res.status(502).json({ error: "data.gov.in se connect nahi hua" });
  }
};
