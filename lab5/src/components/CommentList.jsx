import Comment from "./Comment";

function CommentList({ comments, onLike }) {
  return (
    <div className="comment-list">
      {comments.map((comment) => (
        <Comment
          key={comment.id}
          comment={comment}
          onLike={onLike}
        />
      ))}
    </div>
  );
}

export default CommentList;
