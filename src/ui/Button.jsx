import { Link } from 'react-router-dom';

function Button({ children, ...otherProps }) {
  const base =
    'inline-block text-sm cursor-pointer rounded-full bg-yellow-400  font-semibold tracking-wide text-stone-800 uppercase transition-colors duration-300 hover:bg-yellow-300 focus:bg-yellow-300 focus:ring focus:ring-yellow-300 focus:ring-offset-2 focus:outline-none disabled:cursor-not-allowed ';
  const styles = {
    primary: base + ' px-4 py-3 md:px-6 md:py-4',
    small: base + ' px-4 py-2 md:px-5 md:py-2.5 text-xs',
    round: base + ' px-2.5 py-1 md:px-3.5 md:py-2 text-sm',
    modal:
      'inline-block text-xs sm:text-sm cursor-pointer rounded-full bg-red-500 font-semibold tracking-wide text-stone-800 uppercase transition-colors duration-300 hover:bg-red-400 focus:bg-red-300 focus:ring focus:ring-red-300 focus:ring-offset-1 focus:outline-none disabled:cursor-not-allowed px-4 py-2.5 md:px-6 md:py-3.5',
    secondary:
      'inline-block text-xs sm:text-sm cursor-pointer rounded-full   font-semibold tracking-wide text-stone-800 uppercase transition-colors duration-300 hover:bg-stone-400 focus:bg-stone-300 focus:ring focus:ring-stone-300 focus:ring-offset-2 focus:outline-none disabled:cursor-not-allowed px-4 py-2.5 md:px-6 md:py-3.5 border-2 border-stone-600',
  };
  if (otherProps.to)
    return (
      <Link to={otherProps.to} className={styles[otherProps.type]}>
        {children}
      </Link>
    );
  return (
    <button className={styles[otherProps.type]} {...otherProps}>
      {children}
    </button>
  );
}

export default Button;
