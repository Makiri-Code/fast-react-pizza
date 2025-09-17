import { useDispatch } from 'react-redux';
import Button from '../../ui/Button';
import { deleteItemFromCart } from './cartSlice';

function DeleteItem({ pizzaId }) {
  const dispatch = useDispatch();

  return (
    <Button type="small" onClick={() => dispatch(deleteItemFromCart(pizzaId))}>
      Delete
    </Button>
  );
}

export default DeleteItem;
