// Función de Vercel (se publica sola como /api/clima).
// Le pide los datos a OpenWeatherMap con la clave guardada en la variable de entorno
// OPENWEATHER_API_KEY de Vercel, así la clave nunca llega al navegador ni al repo.
//
// Uso:
//   /api/clima?tipo=actual&ciudad=Buenos%20Aires      -> clima actual
//   /api/clima?tipo=pronostico&ciudad=Buenos%20Aires  -> pronóstico (cada 3 horas, 5 días)

const ENDPOINTS = {
  actual: "https://api.openweathermap.org/data/2.5/weather",
  pronostico: "https://api.openweathermap.org/data/2.5/forecast"
};

module.exports = async (req, res) => {
  const apiKey = process.env.OPENWEATHER_API_KEY;

  if (!apiKey) {
    return res.status(500).json({ message: "OPENWEATHER_API_KEY is not configured" });
  }

  const tipo = String(req.query.tipo || "");
  const ciudad = String(req.query.ciudad || "").trim();

  if (!ENDPOINTS[tipo]) {
    return res.status(400).json({ message: "Invalid type" });
  }

  if (!ciudad || ciudad.length > 100) {
    return res.status(400).json({ message: "Invalid city" });
  }

  const url =
    `${ENDPOINTS[tipo]}?q=${encodeURIComponent(ciudad)}` +
    `&units=metric&appid=${apiKey}`;

  try {
    const respuesta = await fetch(url, { signal: AbortSignal.timeout(8000) });
    const datos = await respuesta.json();

    // Guardar 10 minutos en la caché de Vercel las respuestas buenas:
    // el clima no cambia tan seguido y así se gastan menos consultas de la clave.
    if (respuesta.ok) {
      res.setHeader("Cache-Control", "s-maxage=600, stale-while-revalidate=300");
    }

    return res.status(respuesta.status).json(datos);
  } catch (error) {
    return res.status(502).json({ message: "Could not reach OpenWeatherMap" });
  }
};
