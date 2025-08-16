const express = require("express");
const bodyParser = require("body-parser");
const methodOverride = require("method-override");
const app = express();

let posts = []; // Temporary in-memory storage

// Middleware
app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

// Home Page - View all posts
app.get("/", (req, res) => {
  res.render("index", { posts });
});

// New Post Form
app.get("/new", (req, res) => {
  res.render("new");
});

// View single post page
app.get("/posts/:id", (req, res) => {
  const post = posts.find(p => p.id.toString() === req.params.id);
  if (!post) {
    return res.status(404).render("404", { message: "Post not found" });
  }
  res.render("show", { post });
});

// Create Post
app.post("/posts", (req, res) => {
  const { title, content } = req.body;
  posts.push({ id: Date.now(), title, content });
  res.redirect("/");
});

// Edit Post Form
app.get("/posts/:id/edit", (req, res) => {
  const post = posts.find(p => p.id.toString() === req.params.id);
  if (!post) {
    return res.status(404).render("404", { message: "Post not found" });
  }
  res.render("edit", { post });
});

// Update Post
app.put("/posts/:id", (req, res) => {
  const post = posts.find(p => p.id.toString() === req.params.id);
  if (!post) {
    return res.status(404).render("404", { message: "Post not found" });
  }
  post.title = req.body.title;
  post.content = req.body.content;
  res.redirect(`/posts/${post.id}`);
});

// Delete Post
app.delete("/posts/:id", (req, res) => {
  posts = posts.filter(p => p.id.toString() !== req.params.id);
  res.redirect("/");
});

// 404 Fallback
app.use((req, res) => {
  res.status(404).render("404", { message: "Page not found" });
});

app.listen(3000, () => {
  console.log("Server started on http://localhost:3000");
});
