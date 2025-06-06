import { useState } from "react";

export default function PricingCalculator() {
  const [type, setType] = useState("легковой");
  const [distance, setDistance] = useState(10);
  const [evacuator, setEvacuator] = useState("обычный");
  const [price, setPrice] = useState(null);

  const calculate = () => {
    let base = 50;
    let perKm = 2;
    let typeAdd = 0;
    let evacAdd = 0;

    if (type === "грузовой") typeAdd = 30;
    if (type === "автобус") typeAdd = 40;
    if (type === "мотоцикл") typeAdd = -10;

    if (evacuator === "манипулятор") evacAdd = 20;

    const total = base + distance * perKm + typeAdd + evacAdd;
    setPrice(total);
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium">Тип транспорта</label>
        <select value={type} onChange={e => setType(e.target.value)} className="border p-2 rounded w-full">
          <option value="легковой">Легковой</option>
          <option value="грузовой">Грузовой</option>
          <option value="мотоцикл">Мотоцикл</option>
          <option value="автобус">Автобус</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium">Расстояние (км)</label>
        <input type="number" value={distance} onChange={e => setDistance(Number(e.target.value))} className="border p-2 rounded w-full" min={1} />
      </div>

      <div>
        <label className="block text-sm font-medium">Тип эвакуатора</label>
        <select value={evacuator} onChange={e => setEvacuator(e.target.value)} className="border p-2 rounded w-full">
          <option value="обычный">Обычный</option>
          <option value="манипулятор">С манипулятором</option>
        </select>
      </div>

      <button onClick={calculate} className="bg-orange-500 text-white px-4 py-2 rounded">Рассчитать</button>

      {price !== null && (
        <div className="mt-4 text-lg font-semibold">
          Примерная стоимость: {price} руб.
        </div>
      )}
    </div>
  );
}
