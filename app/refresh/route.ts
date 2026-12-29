import refresh from "./actions";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const tokens = url.searchParams.getAll("token");
  const validToken = process.env.VALID_TOKEN;
  const authorized = Boolean(validToken) && tokens.length === 1 && tokens[0] === validToken;

  if (authorized) {
    const tags = url.searchParams.getAll("tags");
    const refreshTags = tags.length === 1 ? tags[0].split(",").filter(Boolean) : tags;
    await refresh(refreshTags);
  }

  const result = new URL("/refresh/result", url);
  result.searchParams.set("status", authorized ? "success" : "denied");
  return new Response(null, {
    status: 303,
    headers: {
      Location: result.toString(),
      "Cache-Control": "no-store",
      "Referrer-Policy": "no-referrer",
    },
  });
}
