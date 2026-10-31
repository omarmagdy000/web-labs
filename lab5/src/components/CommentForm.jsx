import { useState } from "react";

function CommentForm({ onAddComment }) {
  const [text, setText] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (text === "") return;
    onAddComment(text);
    setText("");
  }

  return (
    <form className="comment-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Write a comment…"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button type="submit" className="post-btn">
        Post
      </button>
    </form>
  );
}

export default CommentForm;
