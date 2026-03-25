import React, { useEffect, useState } from "react";
import axios from "axios";

function FakePostList() {
  const [posts, setPosts] = useState([]);
  const [filtered, setFiltered] = useState([]);

  const fetchData = () => {
    axios.get("https://dummyjson.com/posts")
      .then(res => {
        setPosts(res.data.posts);
        setFiltered(res.data.posts);
      });
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleFilter = (e) => {
    const val = e.target.value;

    if (val === "all") setFiltered(posts);
    else setFiltered(posts.filter(p => p.userId === parseInt(val)));
  };

  return (
    <div>
      <h2>Fake Posts</h2>

      <button onClick={fetchData}>Refresh</button>

      <br /><br />

      <select onChange={handleFilter}>
        <option value="all">All</option>
        <option value="1">User 1</option>
        <option value="2">User 2</option>
      </select>

      {filtered.map(post => (
        <div key={post.id}>
          <h4>{post.title}</h4>
          <p>{post.body}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default FakePostList;