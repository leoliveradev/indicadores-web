const PRECIOS_API_URL =
  process.env.NEXT_PUBLIC_PRECIOS_API_URL ||
  "http://localhost:3001";

export async function getPrecios<T>(
  path: string,
  revalidate = 3600
): Promise<T> {
  const res = await fetch(
    `${PRECIOS_API_URL}${path}`,
    {
      next: { revalidate },
    }
  );

  if (!res.ok) {
    throw new Error(
      `API error: ${path}`
    );
  }

  return res.json() as Promise<T>;
}