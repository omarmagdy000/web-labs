# React Lab 5: Complete Code Review & Explanation Guide

This guide explains **every single file and line of code** in this project so you can confidently discuss and answer any questions from your lab instructor.

---

## 1. Project Overview & Architecture

### How the Data Flows (Props & State)
1. **`App.jsx`** is the **parent** (source of truth). It holds the list of all comments in `useState`.
2. `App` passes:
   - The function `handleAddComment` down to `CommentForm` via the prop `onAddComment`.
   - The array `comments` and the function `handleLike` down to `CommentList` via props `comments` and `onLike`.
3. **`CommentList.jsx`** loops through `comments` and creates individual `Comment` components.
4. **`Comment.jsx`** receives one `comment` object and the `onLike` function to display the name, text, and like button.

```
                  App.jsx (State: comments)
                 /                         \
    (onAddComment prop)             (comments & onLike props)
             /                               \
     CommentForm.jsx                   CommentList.jsx
                                             |
                                     (comment & onLike)
                                             |
                                        Comment.jsx
```

---

## 2. File-by-File Line Breakdown

---

### File 1: `src/components/Comment.jsx`
> **Purpose:** Displays a single comment card with author name, like button, and text.

```jsx
1: function Comment({ comment, onLike }) {
2:   return (
3:     <div className="comment-box">
4:       <div className="comment-header">
5:         <strong>{comment.name}</strong>
6:         <button className="like-btn" onClick={() => onLike(comment.id)}>
7:           Like ❤️ {comment.likes}
8:         </button>
9:       </div>
10:      <p className="comment-text">{comment.text}</p>
11:    </div>
12:  );
13: }
14: 
15: export default Comment;
```

#### Line-by-Line Explanation:
- **Line 1 (`function Comment({ comment, onLike })`):** A functional component that receives two props using object destructuring:
  - `comment`: An object containing `{ id, name, text, likes }`.
  - `onLike`: A callback function passed from `App` via `CommentList`.
- **Line 3 (`<div className="comment-box">`):** Container card for one comment.
- **Line 4-9 (`<div className="comment-header">`):** Top bar containing the author name on the left and the like button on the right.
- **Line 5 (`<strong>{comment.name}</strong>`):** Renders the author's name in bold text.
- **Line 6 (`<button className="like-btn" onClick={() => onLike(comment.id)}>`):** When clicked, it runs an arrow function that calls `onLike(comment.id)`, passing this comment's unique `id` back to the parent.
- **Line 7 (`Like ❤️ {comment.likes}`):** Displays the word "Like", the heart emoji, and the current number of likes.
- **Line 10 (`<p className="comment-text">{comment.text}</p>`):** Displays the actual comment content.
- **Line 15 (`export default Comment;`):** Exports the component so `CommentList` can import and use it.

---

### File 2: `src/components/CommentList.jsx`
> **Purpose:** Takes the list of comments and renders a `Comment` component for each one.

```jsx
1: import Comment from "./Comment";
2: 
3: function CommentList({ comments, onLike }) {
4:   return (
5:     <div className="comment-list">
6:       {comments.map((comment) => (
7:         <Comment
8:           key={comment.id}
9:           comment={comment}
10:          onLike={onLike}
11:        />
12:      ))}
13:    </div>
14:  );
15: }
16: 
17: export default CommentList;
```

#### Line-by-Line Explanation:
- **Line 1 (`import Comment from "./Comment";`):** Imports the child `Comment` component.
- **Line 3 (`function CommentList({ comments, onLike })`):** Receives the array of comments and the `onLike` function from `App`.
- **Line 6 (`{comments.map((comment) => (`):** Uses JavaScript's built-in `.map()` method to loop through the array and return JSX for each item.
- **Line 8 (`key={comment.id}`):** React requires a unique `key` prop on mapped elements to track items efficiently and re-render only what changes.
- **Line 9 (`comment={comment}`):** Passes the comment object down to `Comment`.
- **Line 10 (`onLike={onLike}`):** Passes the like function down to `Comment`.

---

### File 3: `src/components/CommentForm.jsx`
> **Purpose:** Provides an input field and Post button to allow adding new comments.

```jsx
1: import { useState } from "react";
2: 
3: function CommentForm({ onAddComment }) {
4:   const [text, setText] = useState("");
5: 
6:   function handleSubmit(e) {
7:     e.preventDefault();
8:     if (text === "") return;
9:     onAddComment(text);
10:    setText("");
11:  }
12: 
13:  return (
14:    <form className="comment-form" onSubmit={handleSubmit}>
15:      <input
16:        type="text"
17:        placeholder="Write a comment…"
18:        value={text}
19:        onChange={(e) => setText(e.target.value)}
20:      />
21:      <button type="submit" className="post-btn">
22:        Post
23:      </button>
24:    </form>
25:  );
26: }
27: 
28: export default CommentForm;
```

#### Line-by-Line Explanation:
- **Line 1 (`import { useState } from "react";`):** Imports the `useState` hook from React.
- **Line 3 (`function CommentForm({ onAddComment })`):** Receives the `onAddComment` callback function from `App`.
- **Line 4 (`const [text, setText] = useState("");`):** Creates a local state variable `text` with initial value `""` to store what the user types.
- **Line 6-11 (`function handleSubmit(e)`):** Runs when the user submits the form:
  - **Line 7 (`e.preventDefault();`):** Stops the HTML form from refreshing the page on submit.
  - **Line 8 (`if (text === "") return;`):** Prevents adding empty comments.
  - **Line 9 (`onAddComment(text);`):** Calls the parent's function to add the new comment.
  - **Line 10 (`setText("");`):** Clears the input field after posting.
- **Line 14 (`<form className="comment-form" onSubmit={handleSubmit}>`):** Form container listening for submit events (clicking Post or pressing Enter).
- **Line 15-20 (`<input ... />`):** A **controlled input**:
  - `value={text}`: Input value is locked to state.
  - `onChange={(e) => setText(e.target.value)}`: Whenever the user types a letter, state is updated with the current input value.
- **Line 21-23 (`<button type="submit" className="post-btn">Post</button>`):** Submits the form.

---

### File 4: `src/App.jsx`
> **Purpose:** The main application component holding the master state.

```jsx
1: import { useState } from "react";
2: import CommentForm from "./components/CommentForm";
3: import CommentList from "./components/CommentList";
4: import "./App.css";
5: 
6: const initialComments = [
7:   { id: 1, name: "Sara", text: "Great explanation of components!", likes: 5 },
8:   { id: 2, name: "Omar", text: "Props finally make sense to me.", likes: 2 },
9:   { id: 3, name: "Ali", text: "Can we do a lab on useState next week?", likes: 7 },
10:  { id: 4, name: "You", text: "Thanks for the lab, this was fun!", likes: 0 },
11: ];
12: 
13: function App() {
14:   const [comments, setComments] = useState(initialComments);
15: 
16:   function handleAddComment(text) {
17:     const newComment = {
18:       id: Date.now(),
19:       name: "You",
20:       text: text,
21:       likes: 0,
22:     };
23:     setComments([...comments, newComment]);
24:   }
25: 
26:   function handleLike(id) {
27:     const updated = comments.map((c) => {
28:       if (c.id === id) {
29:         return { ...c, likes: c.likes + 1 };
30:       }
31:       return c;
32:     });
33:     setComments(updated);
34:   }
35: 
36:   return (
37:     <div className="container">
38:       <h1>Lab Task</h1>
39:       <div className="card">
40:         <h2>Comments ({comments.length})</h2>
41:         <CommentForm onAddComment={handleAddComment} />
42:         <CommentList comments={comments} onLike={handleLike} />
43:       </div>
44:     </div>
45:   );
46: }
47: 
48: export default App;
```

#### Line-by-Line Explanation:
- **Line 6-11 (`const initialComments = [...]`):** Plain JavaScript array holding the 4 initial comment objects.
- **Line 14 (`const [comments, setComments] = useState(initialComments);`):** Defines `comments` state initialized with `initialComments`. `setComments` is the updater function.
- **Line 16-24 (`function handleAddComment(text)`):**
  - **Line 17-22:** Creates a new object with unique `id: Date.now()`, author `"You"`, text from the input, and `0` likes.
  - **Line 23 (`setComments([...comments, newComment]);`):** Uses the JavaScript spread operator `...` to copy all existing comments and append `newComment` at the end (immutable state update).
- **Line 26-34 (`function handleLike(id)`):**
  - Uses `.map()` to loop over comments.
  - If `c.id === id`, returns a new object with `likes: c.likes + 1`.
  - Otherwise returns the unchanged comment `c`.
  - Calls `setComments(updated)` to trigger a re-render.
- **Line 40 (`<h2>Comments ({comments.length})</h2>`):** Dynamically displays the comment count using `{comments.length}`.
- **Line 41 (`<CommentForm onAddComment={handleAddComment} />`):** Renders the form and passes `handleAddComment` as a prop.
- **Line 42 (`<CommentList comments={comments} onLike={handleLike} />`):** Passes the comments array and the like handler to the list.

---

### File 5: `src/App.css`
> **Purpose:** Simple, clean styling with an emerald green theme and card layout.

- `.container`: Centers the app with a max width of `480px`.
- `.card`: White background card with a green top border (`border-top: 4px solid #198754`).
- `.comment-form`: Flexbox row aligning the input and Post button.
- `.post-btn`: Green background (`#198754`), white text, rounded corners.
- `.comment-box`: Individual card box for each comment with a light gray background (`#f8f9fa`) and subtle border.
- `.comment-header`: Flexbox with `justify-content: space-between` to push the author name to the left and the like button to the right.
- `.like-btn`: White button with clean border, heart icon, and likes counter.

---

### File 6: `src/main.jsx` & `index.html`
- **`index.html`**: Entry HTML file containing `<div id="root"></div>` where React mounts the app.
- **`src/main.jsx`**: Bootstraps React: uses `createRoot(document.getElementById('root')).render(<App />)` to render the root `App` component into the DOM.

---

## 3. Top Questions Your Instructor Might Ask & How to Answer

### Q1: "Why is state kept in App instead of CommentList or Comment?"
> **Answer:** "Because both `CommentForm` (which adds new comments) and `CommentList` (which displays comments) need access to the comments data. In React, when multiple sibling components need the same data, we 'lift state up' to their closest common ancestor, which is `App`."

### Q2: "What is `e.preventDefault()` in CommentForm?"
> **Answer:** "By default, HTML forms trigger a full page reload when submitted. Calling `e.preventDefault()` stops that default browser behavior so our single-page React app can handle the submission in JavaScript without reloading."

### Q3: "Why do we write `setComments([...comments, newComment])` instead of `comments.push(newComment)`?"
> **Answer:** "In React, state must be treated as immutable. If we use `push()`, we directly modify the existing array, and React might not detect the change to re-render. The spread operator `[...comments, newComment]` creates a brand-new array with the new comment added, which cleanly triggers a re-render."

### Q4: "Why do we pass `() => onLike(comment.id)` instead of `onLike(comment.id)`?"
> **Answer:** "If we wrote `onClick={onLike(comment.id)}`, the function would run immediately when the component renders. Wrapping it in an arrow function `() => onLike(comment.id)` ensures it only executes when the user actually clicks the button."

### Q5: "What is the purpose of `key={comment.id}` in CommentList?"
> **Answer:** "React uses keys to identify which items in a list have changed, been added, or been removed. Using a unique identifier like `comment.id` allows React to update only the specific DOM element that changed rather than re-rendering the whole list."

