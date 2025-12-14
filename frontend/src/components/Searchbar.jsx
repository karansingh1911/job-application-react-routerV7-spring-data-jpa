const Searchbar = ({ inputString, setInputString }) => {
  function handleSearch(event) {
    setInputString(event.target.value);
  }
  return (
    <div className="w-full flex justify-center mt-6 px-4">
      <div className="relative w-full max-w-2xl">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-5 h-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 105.65 5.65a7.5 7.5 0 0011 11z"
            />
          </svg>
        </span>

        <input
          type="text"
          placeholder="Search jobs..."
          value={inputString}
          onChange={handleSearch}
          className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 
                 shadow-sm bg-white focus:outline-none focus:ring-2 
                 focus:ring-blue-500 focus:border-blue-500 text-gray-700"
        />
      </div>
    </div>
  );
};
export default Searchbar;
