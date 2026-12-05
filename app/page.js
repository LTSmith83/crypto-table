
import Home from "../components/Home";

export default async function Page() {
  const response = await fetch(
    "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=20&page=1&sparkline=false&price_change_percentage=24h",
    {
      next: { revalidate: 60 },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch cryptocurrency data");
  }

  const coins = await response.json();

  return <Home coins={coins} />;
}
