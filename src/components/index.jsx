
const Itemscard = ({
  item,
  Toggle_fun,
  Priority_fun,
  Del_fun
}) => {

  // Change priority
  function handlePriorityClick() {
    let newPriority;

    if (item.priority === 'High') {
      newPriority = 'Medium';
    }
    else if (item.priority === 'Medium') {
      newPriority = 'Low';
    }
    else {
      newPriority = 'High';
    }

    Priority_fun(item.id, newPriority);
  }

  return (
    <li className={item.isPurchased ? "completed" : ""}>

      <input
        type="checkbox"
        checked={item.isPurchased}
        onChange={() => Toggle_fun(item.id)}
      />

      <h3 style={{
        textDecoration: item.isPurchased ? 'line-through' : 'none'
      }}>
        {item.name}
      </h3>

      <button
        className={`priority-${item.priority.toLowerCase()}`}
        onClick={handlePriorityClick}
      >
        {item.priority}
      </button>

      <button onClick={() => Del_fun(item.id)}>
        Remove
      </button>

    </li>
  );
};

export default Itemscard;
