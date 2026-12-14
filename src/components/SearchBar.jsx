import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';

function SearchBar({
  value,
  onChange,
  placeholder = 'Search ShopZone products...',
  navigateOnSubmit = true,
}) {
  const [localQuery, setLocalQuery] = useState(value || '');
  const navigate = useNavigate();

  useEffect(() => {
    if (typeof value === 'string') {
      setLocalQuery(value);
    }
  }, [value]);

  const handleInput = (e) => {
    const nextValue = e.target.value;
    setLocalQuery(nextValue);
    if (typeof onChange === 'function') {
      onChange(nextValue);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = localQuery.trim();

    if (navigateOnSubmit) {
      if (trimmed) {
        navigate(`/products?search=${encodeURIComponent(trimmed)}`);
      } else {
        navigate('/products');
      }
    } else if (typeof onChange === 'function') {
      onChange(trimmed);
    }
  };

  return (
    <form className="search-box" onSubmit={handleSubmit} role="search">
      <input
        type="text"
        value={localQuery}
        onChange={handleInput}
        placeholder={placeholder}
        aria-label="Search products"
      />
      <button type="submit" aria-label="Search">
        <Search size={18} />
      </button>
    </form>
  );
}

export default SearchBar;