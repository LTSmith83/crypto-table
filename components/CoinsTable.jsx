
export default function CoinsTable({ coins }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
      <table className="w-full min-w-[600px] text-sm">
        <thead className="bg-gray-100 text-gray-600">
          <tr>
            <th className="px-4 py-4 text-left">Rank</th>
            <th className="px-4 py-4 text-left">Asset</th>
            <th className="px-4 py-4 text-right">Current Price</th>
            <th className="px-4 py-4 text-right">24h Change (%)</th>
          </tr>
        </thead>

        <tbody>
          {coins.slice(0, 20).map((coin, index) => {
            const change = coin.price_change_percentage_24h;

            return (
              <tr
                key={coin.id}
                className="border-b border-gray-100 transition-colors duration-200 hover:bg-blue-50"
              >
                <td className="px-4 py-4 font-medium text-gray-500">
                  {index + 1}
                </td>

                <td className="px-4 py-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={coin.image}
                      alt={coin.name}
                      className="h-6 w-6 object-contain"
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

                <td className="px-4 py-4 text-right font-medium text-gray-900 tabular-nums">
                  {coin.current_price == null
                    ? "N/A"
                    : coin.current_price.toLocaleString("en-US", {
                        style: "currency",
                        currency: "USD",
                        maximumFractionDigits:
                          coin.current_price < 1 ? 8 : 2,
                      })}
                </td>

                <td className="px-4 py-4 text-right">
                  <span
                    className={`inline-block min-w-[90px] rounded-lg px-3 py-1.5 text-center font-semibold tabular-nums ${
                      change == null || change === 0
                        ? "bg-gray-100 text-gray-500"
                        : change > 0
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {change == null
                      ? "N/A"
                      : `${change > 0 ? "▲ +" : change < 0 ? "▼ " : ""}${change.toFixed(2)}%`}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
