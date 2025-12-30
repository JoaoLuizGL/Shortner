export async function shortenUrl(url: string): Promise<string> {
  const response = await fetch("http://localhost:3000/shorten", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ url }),
  });

  if (!response.ok) {
    const error = await response.json();
    console.log(error.error.message.details[0].message);
    throw new Error(error.error || "Erro ao encurtar URL");
  }

  const data = await response.json();
  return data.shortUrl;
}
