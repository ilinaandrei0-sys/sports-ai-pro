// redeploy
export default async (request) => {
  const key = Netlify.env.get("SPORTSTATS_KEY");

  if (!key) {
    return Response.json({
      error: "API key nu este configurată."
    }, { status: 503 });
  }

  const url = new URL(request.url);
  const sport = url.searchParams.get("sport") || "soccer";
  const date = url.searchParams.get("date");
  const limit = Math.min(
    Math.max(Number(url.searchParams.get("limit") || 100), 1),
    100
  );

  const allowed = [
    "soccer", "basketball", "tennis", "hockey",
    "baseball", "american-football", "cricket",
    "handball", "volleyball"
  ];

  if (!allowed.includes(sport)) {
    return Response.json({
      error: "Sport nesuportat."
    }, { status: 400 });
  }

  if (date && !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return Response.json({
      error: "Data invalida."
    }, { status: 400 });
  }

  const api = new URL(
    `https://api.sportstatsapi.com/api/v1/${sport}/matches`
  );

  if (date) api.searchParams.set("date", date);

  api.searchParams.set("limit", String(limit));

  try {
    const response = await fetch(api, {
      headers: {
        Authorization: `Bearer ${key}`
      }
    });

    const body = await response.text();

    return new Response(body, {
      status: response.status,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "no-store"
      }
    });

  } catch (error) {
    return Response.json({
      error: "Eroare la conectarea API."
    }, { status: 502 });
  }
};
