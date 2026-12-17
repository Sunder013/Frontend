import { useDispatch, useSelector } from 'react-redux';
import { increment, decrement } from './store/ElectronicSlice';

function App() {
  const data = useSelector((state) => state.Electronics.items);
  

  const dispatch = useDispatch();




  return (
    <div>
      <h1>Electronics ({data.length})</h1>
      <p aria-live="polite">{data.join(", ") || "Inventory empty"}</p>
      <button onClick={() => dispatch(increment('Washing Machine'))}>
        Add Item
      </button>
      <button disabled={!data.length} onClick={() => dispatch(decrement())}>
        Delete Item
      </button>
    </div>
  );
}

export default App;