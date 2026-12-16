import { items } from "../data/items";

export default function Home() {
  return (
    <div>
      <h1>Places in Chittagong</h1>
      <p>Welcome! I have {items.length} places in my collection.</p>
    </div>
  );
}