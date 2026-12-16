import { useParams, Link } from "react-router-dom";
import { items } from "../data/items";

export default function ItemDetail() {
  const { id } = useParams();
  const item = items.find((i) => i.id === Number(id));

  if (!item) {
    return (
      <div>
        <h1>Place not found</h1>
        <Link to="/items">Back to list</Link>
      </div>
    );
  }

  return (
    <div>
      <h1>{item.name}</h1>
      <p>Category: {item.category}</p>
      <p>Area: {item.area}</p>
      <p>Best time to visit: {item.bestTime}</p>
      <Link to="/items"><button>Back to list</button></Link>
    </div>
  );
}