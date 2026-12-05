
import CoinsTable from "./CoinsTable";

export default function Home({ coins }) {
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
            Explore the top 20 cryptocurrencies by market capitalization.
          </p>
        </header>

        <CoinsTable coins={coins} />

        <footer className="mt-6 text-center text-sm text-gray-500">
          Market data provided by CoinGecko.
        </footer>

      </div>
    </main>
  );
}
