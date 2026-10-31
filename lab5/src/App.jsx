import { useState } from "react";
import CommentForm from "./components/CommentForm";
import CommentList from "./components/CommentList";
import "./App.css";

const initialComments = [
  { id: 1, name: "mariam", text: "Great explanation of components!", likes: 5 },
]

function App() {
  const [comments, setComments] = useState(initialComments);

  function handleAddComment(text) {
    const newComment = {
      id: Date.now(),
      name: "You",
      text: text,
      likes: 0,
    };
    setComments([...comments, newComment]);
  }

  function handleLike(id) {
    const updated = comments.map((c) => {
      if (c.id === id) {
        return { ...c, likes: c.likes + 1 };
      }
      return c;
    });
    setComments(updated);
  }

  return (
    <div className="container">
      <h1>Lab Task</h1>
      <div className="card">
        <h2>Comments ({comments.length})</h2>
        <CommentForm onAddComment={handleAddComment} />
        <CommentList comments={comments} onLike={handleLike} />
      </div>
    </div>
  );
}

export default App;
