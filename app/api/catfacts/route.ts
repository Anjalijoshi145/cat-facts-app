export async function GET(request:Request) {
  const { searchParams } = new URL(request.url);
  const limit = searchParams.get("limit") || 1;
  const res = await fetch(`https://catfact.ninja/facts?limit=${limit}`);
  const data = await res.json();
  return Response.json(data);
}
