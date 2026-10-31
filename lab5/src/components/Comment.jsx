function Comment({ comment, onLike }) {
  return (
    <div className="comment-box">
      <div className="comment-header">
        <strong>{comment.name}</strong>
        <button className="like-btn" onClick={() => onLike(comment.id)}>
          Like ❤️ {comment.likes}
        </button>
      </div>
      <p className="comment-text">{comment.text}</p>
    </div>
  );
}

export default Comment;
