import { useState } from "react";

function App() {
  const [gym, setGym] = useState(false);
  const [yoga, setYoga] = useState(false);
  const [pool, setPool] = useState(false);

  const total =
    (gym ? 200000 : 0) +
    (yoga ? 150000 : 0) +
    (pool ? 100000 : 0); 

  const count = [gym, yoga, pool].filter(Boolean).length;
  const discount = count > 2 ? total * 0.1 : 0;
  const finalPrice = total - discount;

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-900 via-black to-zinc-900 flex items-center justify-center text-white">
      <div className="w-[360px] rounded-2xl p-6 bg-zinc-900/80 backdrop-blur border border-zinc-800 shadow-2xl">

        <h1 className="text-2xl font-bold text-center mb-1">
          Elite Fitness
        </h1>
        <p className="text-center text-sm text-zinc-400 mb-6">
          Premium Membership
        </p>

        {/* Services */}
        <div className="space-y-3">
          <label className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer
            ${gym ? "border-yellow-500 bg-yellow-500/10" : "border-zinc-700 hover:border-zinc-500"}`}>
            <div className="flex items-center gap-2">
              <input type="checkbox" onChange={() => setGym(!gym)} />
              <span>💪 Gym</span>
            </div>
            <span className="text-sm">200 000</span>
          </label>

          <label className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer
            ${yoga ? "border-purple-500 bg-purple-500/10" : "border-zinc-700 hover:border-zinc-500"}`}>
            <div className="flex items-center gap-2">
              <input type="checkbox" onChange={() => setYoga(!yoga)} />
              <span>🧘 Yoga</span>
            </div>
            <span className="text-sm">150 000</span>
          </label>

          <label className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer
            ${pool ? "border-cyan-500 bg-cyan-500/10" : "border-zinc-700 hover:border-zinc-500"}`}>
            <div className="flex items-center gap-2">
              <input type="checkbox" onChange={() => setPool(!pool)} />
              <span>🏊 Pool</span>
            </div>
            <span className="text-sm">100 000</span>
          </label>
        </div>

        {/* Price */}
        <div className="mt-6 border-t border-zinc-700 pt-4 space-y-2 text-sm">
          <div className="flex justify-between text-zinc-400">
            <span>Umumiy</span>
            <span>{total.toLocaleString()} so‘m</span>
          </div>

          {discount > 0 && (
            <div className="flex justify-between text-green-400">
              <span>Chegirma 10%</span>
              <span>-{discount.toLocaleString()}</span>
            </div>
          )}

          <div className="flex justify-between text-lg font-bold text-yellow-400">
            <span>Yakuniy</span>
            <span>{finalPrice.toLocaleString()} so‘m</span>
          </div>
        </div>

        <button className="mt-6 w-full py-3 rounded-xl bg-yellow-500 text-black font-semibold hover:bg-yellow-400 transition">
          Join Premium
        </button>

      </div>
    </div>
  );
}

export default App;
