
export default function CoinsTable({ coins }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
      <table className="w-full text-sm">
        <thead className="bg-gray-100 text-gray-600">
          <tr>
            <th className="px-4 py-4 text-left">Asset</th>
            <th className="px-4 py-4 text-right">Current Price</th>
            <th className="px-4 py-4 text-right">24h Change (%)</th>
          </tr>
        </thead>

        <tbody>
          {coins.slice(0, 20).map((coin) => (
            <tr
              key={coin.id}
              className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
            >
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <img
                    src={coin.image}
                    alt={coin.name}
                    className="h-6 w-6"
                  />
                  <div>
                    <p className="font-semibold text-gray-900">
                      {coin.name}
                    </p>
                    <p className="text-xs uppercase text-gray-500">
                      {coin.symbol}
                    </p>
                  </div>
                </div>
              </td>

              <td className="px-4 py-3 text-right font-medium text-gray-900 tabular-nums">
                {coin.current_price.toLocaleString("en-US", {
                  style: "currency",
                  currency: "USD",
                  maximumFractionDigits: coin.current_price < 1 ? 8 : 2,
                })}
              </td>

              <td
                className={`px-4 py-3 text-right font-semibold tabular-nums ${
                  coin.price_change_percentage_24h == null
                    ? "text-gray-500"
                    : coin.price_change_percentage_24h >= 0
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {coin.price_change_percentage_24h == null
                  ? "N/A"
                  : `${coin.price_change_percentage_24h > 0 ? "+" : ""}${coin.price_change_percentage_24h.toFixed(2)}%`}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
