const express = require("express");
const app = express();
app.use(express.json());

app.get('/', (req, res) => {
    res.send("Hello from Express!");
});

const posts = []

// Get all posts
app.get('/posts', (req, res) => {
  res.json(posts);
});


// Create a new post
app.post("/posts", (req, res) => {
    // receive a JSON payload like {"title": "...", "content": "...."}
    const post = {
    id: posts.length+1,
    title: req.body["title"],
    content: req.body["content"],
    comments: []
    }
    console.log(`Adding this new post ${JSON.stringify(post)}`)
    posts.push(post)
    console.log(`Posts: ${JSON.stringify(posts)}`)
    res.status(201)
    res.json(post)
    res.end()
})


// Get a specific post by id
app.get("/posts/:id", (req, res) => {
    const id = parseInt(req.params["id"])
    const post = posts[posts.findIndex(p => p.id === id)]

    if (!post) {
        res.status(404)
        return res.json({ message: "Post not found" })
    }

    res.json(post)
})

// Create a new comment on a specific post
app.post("/posts/:id/comments", (req, res) => {
    const id = Number(req.params["id"])
    const post = posts[posts.findIndex(p => p.id === id)]

    if (!post) {
        res.status(404)
        return res.json({ message: "Post not found" })
    }

    if (!req.body || !req.body["text"]) {
        res.status(400)
        return res.json({ message: "Comment text is required" })
    }

    if (!post.comments) {
        post.comments = []
    }

    const comment = {
        text: req.body["text"]
    }

    post.comments.push(comment)
    res.status(201)
    res.json(comment)
})

// Get all comments on a specific post
app.get("/posts/:id/comments", (req, res) => {
    const id = Number(req.params["id"])
    const post = posts[posts.findIndex(p => p.id === id)]

    if (!post) {
        res.status(404)
        return res.json({ message: "Post not found" })
    }

    if (!post.comments) {
        post.comments = []
    }

    res.json(post.comments)
})

app.listen(3000, () => {
console.log("Server running on http://localhost:3000");
});