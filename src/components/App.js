import React, { useState, useEffect, useMemo } from "react";
import './../styles/App.css';

const App = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userId, setUserId] = useState("");

  const fetchPosts = () => {
    setLoading(true);
    setError(null);
    
    let url = "https://jsonplaceholder.typicode.com/posts";
    if (userId) {
      url += `?userId=${userId}`;
    }
    
    return fetch(url)
      .then(response => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .catch(err => {
        setError(err.message);
        return [];
      });
  };

  const cachedDataPromise = useMemo(() => {
    return fetchPosts();
  }, [userId]);

  useEffect(() => {
    let isMounted = true;
    
    setLoading(true);
    
    cachedDataPromise.then(data => {
      if (isMounted) {
        setPosts(data);
        setLoading(false);
      }
    }).catch(err => {
      if (isMounted) {
        setError(err.message);
        setLoading(false);
      }
    });

    return () => {
      isMounted = false;
    };
  }, [cachedDataPromise]);

  return (
    <div className="App">
      
      <div style={{ marginBottom: "20px" }}>
        <label>
          Filter by User ID: 
          <input
            type="number"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            placeholder="Enter user ID (1-10)"
            style={{ marginLeft: "10px", padding: "5px" }}
          />
        </label>
      </div>

      {loading && (
        <div style={{ textAlign: "center", padding: "20px" }}>
          <p>Loading posts...</p>
        </div>
      )}

      {error && (
        <div style={{ color: "red", textAlign: "center", padding: "20px" }}>
          <p>Error: {error}</p>
        </div>
      )}

      {!loading && !error && (
        <div>
          {posts.length === 0 && userId && (
            <p>No posts found for User ID {userId}</p>
          )}
          <ul style={{ }}>
            {posts.map(post => (
              <li 
                key={post.id} 
                style={{ 
                  padding: "10px",
                }}
              >
                <h4 style={{ margin: "0 0 10px 0", color: "#333" }}>
                  {post.title}
                </h4>
                <p style={{ margin: 0, color: "#666" }}>
                  {post.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default App;