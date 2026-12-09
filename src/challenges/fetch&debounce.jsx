
import { useState, useEffect } from 'react';

function SearchUser() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [debounce, setDebounce] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function fetchUser() {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(
          'https://jsonplaceholder.typicode.com/users',
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error('user not found');
        }

        const data = await response.json();

        setUsers(data);
      } catch (error) {
        if (error.name === 'AbortError') {
          return;
        }
        setError(error.message);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }
    fetchUser();

    return () => {
      controller.abort();
    };
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounce(search);
    }, 1000);

    return () => {
      clearTimeout(timer);
    };
  }, [search]);

  const filterUser = users.filter((user) => {
    return user.name.toLowerCase().includes(debounce.toLowerCase());
  });

  if (loading) {
    return <h2>Loading...</h2>;
  }

  if (error) {
    return <h2>Error:{error}</h2>;
  }

  return (
    <div>
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filterUser.length === 0 ? (
        <p>user not found</p>
      ) : (
        filterUser.map((user) => {
          return (
            <div key={user.id}>
              <h2>{user.name}</h2>
              <h2>{user.email}</h2>
            </div>
          );
        })
      )}
    </div>
  );
}
export default SearchUser;
