import { useDispatch } from 'react-redux';
import Button from '../../ui/Button';
import { clearCart } from './cartSlice';
function Modal({ setShowDeleteModal }) {
  const dispatch = useDispatch();
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-stone-200/50 backdrop-blur-xs">
      <div className="mx-3 space-y-6 rounded-2xl bg-stone-50 px-4 py-6">
        <p className="text-center font-bold text-stone-700">
          Are you sure you want to empty your cart ?
        </p>
        <div className="flex items-center justify-between px-4">
          <Button type="small" onClick={() => dispatch(clearCart())}>
            Yes, continue
          </Button>
          <Button type="modal" onClick={() => setShowDeleteModal(false)}>
            No, cancel
          </Button>
        </div>
      </div>
    </div>
  );
}

export default Modal;
