
import CoinsTable from "./CoinsTable";

export default function Home({ coins }) {
  const gaining = coins.filter(
    (coin) => coin.price_change_percentage_24h > 0
  ).length;

  const declining = coins.filter(
    (coin) => coin.price_change_percentage_24h < 0
  ).length;

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-5xl">

        <header className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-blue-600">
            Market Overview
          </p>

          <h1 className="text-4xl font-bold text-gray-900">
            Crypto Market
          </h1>

          <p className="mt-2 text-gray-500">
            Track the top 20 cryptocurrencies by market capitalization.
          </p>
        </header>

        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">

          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
            <p className="text-sm font-medium text-gray-500">
              Total Assets
            </p>
            <p className="mt-2 text-3xl font-bold text-gray-900">
              {coins.length}
            </p>
          </div>

          <div className="rounded-xl border border-green-200 bg-green-50 p-6 shadow-sm transition-shadow hover:shadow-md">
            <p className="text-sm font-medium text-green-700">
              Gaining
            </p>
            <p className="mt-2 text-3xl font-bold text-green-600">
              {gaining}
            </p>
          </div>

          <div className="rounded-xl border border-red-200 bg-red-50 p-6 shadow-sm transition-shadow hover:shadow-md">
            <p className="text-sm font-medium text-red-700">
              Declining
            </p>
            <p className="mt-2 text-3xl font-bold text-red-600">
              {declining}
            </p>
          </div>

        </div>

        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">
            Top Cryptocurrencies
          </h2>

          <span className="text-sm text-gray-500">
            {coins.length} assets
          </span>
        </div>

        <CoinsTable coins={coins} />

        <footer className="mt-6 text-center text-sm text-gray-500">
          Market data provided by CoinGecko.
        </footer>

      </div>
    </main>
  );
}
