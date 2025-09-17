import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function SearchOrder() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!searchQuery) return;
    navigate(`/order/${searchQuery}`);
  };
  return (
    <form onSubmit={handleSubmit}>
      <input
        className="focus:ring-opacity-50 w-28 rounded-full bg-yellow-100 px-4 py-2 text-sm transition-all duration-300 placeholder:text-stone-400 focus:ring focus:ring-yellow-500 focus:outline-none sm:w-64 sm:focus:w-72"
        placeholder="Search order #"
        type="search"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
    </form>
    // <Form method="POST">
    //   <input type="search" placeholder="Search order #" name="searchQuery" />
    // </Form>
  );
}

// export const action = async ({ request }) => {
//   const formData = await request.formData();
//   const data = Object.fromEntries(formData);
//   const searchQuery = data.searchQuery;
//   return redirect(`/order/${searchQuery}`);
// };
export default SearchOrder;
