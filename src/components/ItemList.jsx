import Item from "./Item";

export default function ItemList({ food, isLoading }) {
  if (isLoading) {
    return (
      <div>
        <p>Loading...</p>
      </div>
    );
  } else {
    return (
      <div>
        {food.extendedIngredients.map((item, index) => (
          <Item key={`${item.id}-${index}`} item={item} />
        ))}
      </div>
    );
  }
}
