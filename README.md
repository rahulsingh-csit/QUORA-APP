# 📝 Quora-like Posts App

A simple **Quora-inspired web application** built using **Node.js, Express, and EJS** that allows users to create, view, and edit posts.

---

## 🚀 Features

* 🏠 View all posts in a clean feed
* ➕ Create a new post
* 🔍 View individual post details
* ✏️ Edit existing posts
* 🔄 RESTful routing (GET, POST, PATCH)
* 🆔 Unique post identification using UUID

---

## 🛠️ Tech Stack

* **Backend:** Node.js, Express.js
* **Frontend:** EJS (Embedded JavaScript Templates), HTML, CSS
* **Utilities:** UUID, Method-Override

---

## 📂 Project Structure

```
project/
│
├── views/
│   ├── index.ejs
│   ├── new.ejs
│   ├── show.ejs
│   └── edit.ejs
│
├── public/
│   └── style.css
│
├── index.js
├── package.json
```

---

## ⚙️ How It Works

* Posts are stored in a local array (in-memory storage).
* Each post has a unique ID generated using UUID.
* EJS templates dynamically render data on the frontend.
* Method-override is used to handle PATCH requests from HTML forms.

---

## 🧠 Learning Outcomes

* Understanding RESTful routing in Express
* Handling form data and middleware
* Dynamic rendering using EJS
* Implementing CRUD operations
* Managing routes and URL parameters

---

## 🔮 Future Improvements

* 🗑️ Add delete functionality
* 💾 Integrate database (MongoDB)
* 🔐 Add authentication system
* 🎨 Improve UI/UX

---

## 📌 Note

This is a beginner-friendly project created for learning purposes and does not use a database (data resets on server restart).

---

✨ *Feel free to fork, improve, and build upon this project!*
