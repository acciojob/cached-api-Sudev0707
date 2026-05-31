import React, { useState, useEffect, useMemo } from "react";
import './../styles/App.css';

const App = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchPosts = () => {
    setLoading(true);
    setError(null);
    
    return fetch("https://jsonplaceholder.typicode.com/posts")
      .then(response => {
        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }
        return response.json();
      });
  };

  useMemo(() => {
    fetchPosts()
      .then(data => {
        setPosts(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div className="App">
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
          <ul>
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