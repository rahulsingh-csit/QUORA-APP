const express = require("express");
const app = express();
const port = 8080;
const path = require("path");
const { v4: uuidv4 } = require("uuid");
// middleware
const methodOverride = require("method-override");
app.use(methodOverride("_method"));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// view engine setup
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// data
let posts = [
  {
    id:uuidv4(),
    username: "Rahul Singh",
    content: "Persuing Master of Cmputer Applications from NIT RAIPUR and I am a full stack web developer"
  },
  {
    id:uuidv4(),
    username: "Ankit",
    content: "Passnoate about coding and love to learn new things and explore new technologies. he is a full stack web developer"
  },
  {
    id:uuidv4(),
    username: "Anuj Kumar",
    content: "Jaunpur se hu etna kafi hai"
  }
];

// route
app.get("/posts", (req, res) => {
  res.render("index", { posts });
});

app.get("/posts/new",(req, res) => {
  res.render("new");
});

app.post("/posts", (req, res) => {
  let { username, content } = req.body;
  let id=uuidv4();
  posts.push({ id,username, content });
  console.log(req.body);
  res.redirect("/posts");
});

app.get("/posts/:id", (req, res) => {
  let { id } = req.params;
  console.log(id);
  let post = posts.find((p) => p.id === id);
  res.render("show", { post });
});
//PATCH 
app.patch("/posts/:id", (req, res) => {
  let { id } = req.params;
  let newContent = req.body.content;
  let post = posts.find((p) => p.id === id);
     post.content = newContent;
  console.log(post);
 res.redirect("/posts");
});
 //EDIT
app.get("/posts/:id/edit", (req, res) => {
  let { id } = req.params;
  let post = posts.find((p) => p.id === id);
  res.render("edit", { post });
});

//DELETE
app.delete("/posts/:id", (req, res) => {
  let { id } = req.params;
  posts = posts.filter((p) => p.id !== id);
  res.redirect("/posts");
});
// server
app.listen(port, () => {
  console.log(`Server is listening on port ${port}`);
});