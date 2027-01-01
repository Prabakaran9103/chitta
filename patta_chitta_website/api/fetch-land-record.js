export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const key = process.env.LANDLENS_KEY;
  if (!key) return res.status(500).json({ error: "Website owner has not configured the LandLens API key." });

  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch { return res.status(400).json({ error: "Invalid JSON request." }); }
  }
  if (!body || !body.district_code || !body.taluk_code || !body.village_code) {
    return res.status(400).json({ error: "District, Taluk and Village codes are required." });
  }
  if (!body.survey_number && !body.patta_number) {
    return res.status(400).json({ error: "Provide a survey number or Patta number." });
  }

  try {
    const upstream = await fetch("https://verified.realestate/api/v1/tools/fetch_land_record", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${key}`,
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(120000)
    });
    const text = await upstream.text();
    let data;
    try { data = JSON.parse(text); } catch { data = { provider_response: text.slice(0, 4000) }; }
    if (!upstream.ok && data.status !== "not_found") {
      return res.status(upstream.status).json({ error: data.message || data.error || "LandLens request failed.", provider: data });
    }
    return res.status(200).json(data);
  } catch (error) {
    return res.status(502).json({ error: error.name === "TimeoutError" ? "LandLens request timed out. Please retry." : "Could not reach LandLens API." });
  }
}
