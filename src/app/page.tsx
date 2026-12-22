import { Landmark, MessagesSquare, ScanQrCode, ShoppingBasket } from "lucide-react";

const topics = [
  { icon: ScanQrCode, title: "UPI payments", task: "Scan a shop’s QR code and pay." },
  { icon: Landmark, title: "Mobile banking", task: "Check your balance and recent payments." },
  { icon: ShoppingBasket, title: "Groceries", task: "Order milk and bread for delivery." },
  { icon: MessagesSquare, title: "Messaging", task: "Send a family photo and spot spam." },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-8 sm:py-16">
      <h1 className="text-[28px] font-semibold">FirstTry</h1>
      <p className="mt-4 text-secondary">
        Practice everyday apps at your own pace. No money changes hands,
        and no orders or messages are sent.
      </p>
      <h2 className="mt-8 text-2xl font-semibold">Upcoming lessons</h2>
      <ul className="mt-4 divide-y divide-slate-300 border-y border-slate-300">
        {topics.map(({ icon: Icon, title, task }) => (
          <li key={title} className="flex items-start gap-4 py-4">
            <Icon aria-hidden="true" size={32} className="shrink-0" />
            <div>
              <h3 className="font-semibold">{title}</h3>
              <p className="text-secondary">{task}</p>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
