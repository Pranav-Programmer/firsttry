import { Milk, Sandwich, ShoppingBasket, MapPin, Search } from "lucide-react";
import { useState } from "react";
import type { ScreenProps } from "./AppScreen";

function MilkSearch({ hi, actions }: Pick<ScreenProps, "hi" | "actions">) {
  const [query, change] = useState("");
  const term = query.trim().toLowerCase();
  const milk = hi ? "दूध" : "Milk";
  const found = term && ["milk", "दूध", "amul", "doodh"].some(word => word.includes(term));
  return (
    <>
      <label className="flex items-center gap-2 rounded-xl border px-2">
        <Search aria-hidden />
        <input type="search" aria-label={hi ? "किराना खोजें" : "Search groceries"} aria-describedby="instruction" placeholder={milk}
          className="w-full placeholder:text-secondary" value={query} onChange={e => change(e.target.value)} />
      </label>
      {found ? (
        <>
          <p aria-live="polite" className="flex items-center gap-4">
            <Milk size={48} aria-hidden /> Amul Taaza · 500 ml · ₹30
          </p>
          {actions}
        </>
      ) : (
        <button className="gap-2 border-b" onClick={() => change(milk)}>
          <Milk aria-hidden />{milk}
        </button>
      )}
    </>
  );
}

export function Groceries({ id, hi, actions }: ScreenProps) {
  if (id === "support") return actions;
  if (id === "milk") return <MilkSearch hi={hi} actions={actions} />;
  const address = (
    <div className="flex items-center gap-2 bg-amber-50 p-4">
      <MapPin aria-hidden />{hi ? "घर · फ़्लैट 12, शांति नगर" : "Home · Flat 12, Shanti Nagar"}
    </div>
  );
  return (
    <>
      {id === "search" && address}
      {id === "bread" && (
        <div className="flex items-center gap-4">
          <Sandwich aria-hidden size={48} />
          {hi ? "ब्राउन ब्रेड" : "Brown bread"} · 400 g · ₹40
        </div>
      )}
      {["cart", "order", "cash"].includes(id) && (
        <div className="grid gap-2">
          <p className="flex items-center gap-2"><Milk aria-hidden />{hi ? "दूध" : "Milk"} × 1 · ₹30</p>
          <p className="flex items-center gap-2"><Sandwich aria-hidden />{hi ? "ब्रेड" : "Bread"} × 1 · ₹40</p>
          <p className="flex items-center gap-2 border-t pt-2 font-semibold">
            <ShoppingBasket aria-hidden />{hi ? "कुल" : "Total"} · ₹70
          </p>
        </div>
      )}
      {["address", "order"].includes(id) && address}
      {id === "order" && <p>{hi ? "डिलीवरी पर नकद" : "Cash on Delivery"}</p>}
      {actions}
      {id === "search" && (
        <div className="flex justify-around bg-slate-100 py-4">
          <span><Milk aria-hidden />{hi ? "डेयरी" : "Dairy"}</span>
          <span><Sandwich aria-hidden />{hi ? "बेकरी" : "Bakery"}</span>
        </div>
      )}
    </>
  );
}
