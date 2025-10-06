const localQuotes = [
  { content: "The best way to get started is to quit talking and begin doing.", author: "Walt Disney" },
  { content: "Don’t let yesterday take up too much of today.", author: "Will Rogers" },
  { content: "It’s not whether you get knocked down, it’s whether you get up.", author: "Vince Lombardi" },
  { content: "If you can dream it, you can do it.", author: "Walt Disney" },
  { content: "Act as if what you do makes a difference. It does.", author: "William James" }
];

export async function GET() {
  const random = localQuotes[Math.floor(Math.random() * localQuotes.length)];

  return new Response(JSON.stringify(random), {
    headers: { "Content-Type": "application/json" },
  });
}
