import { Link } from "react-router-dom";

export default function ItemCard({ item }) {
  return (
    <div className="card">
      <h3>{item.name}</h3>
      <p>{item.category}</p>
      <p>{item.area} · Best time: {item.bestTime}</p>
      <Link to={`/items/${item.id}`}>View details</Link>
    </div>
  );
}