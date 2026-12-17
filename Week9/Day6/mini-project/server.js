const express = require("express");
const path = require("path");
const Parser = require("rss-parser");

const app = express();
const parser = new Parser();
const port = process.env.PORT || 3000;
const feedUrl = "https://thefactfile.org/feed/";

const cache = { posts: [], fetchedAt: 0 };
const cacheTtlMs = 5 * 60 * 1000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "public"));
app.use(express.urlencoded({ extended: false }));

async function getPosts() {
  const isStale = Date.now() - cache.fetchedAt > cacheTtlMs;

  if (!cache.posts.length || isStale) {
    const feed = await parser.parseURL(feedUrl);
    cache.posts = feed.items;
    cache.fetchedAt = Date.now();
  }

  return cache.posts;
}

function getCategories(posts) {
  const categories = new Set();

  posts.forEach((post) => {
    (post.categories || []).forEach((category) => categories.add(category));
  });

  return [...categories].sort();
}

app.get("/", async (req, res, next) => {
  try {
    const posts = await getPosts();
    res.render("pages/index", { posts });
  } catch (error) {
    next(error);
  }
});

app.get("/search", async (req, res, next) => {
  try {
    const posts = await getPosts();
    res.render("pages/search", { posts: [], categories: getCategories(posts) });
  } catch (error) {
    next(error);
  }
});

app.post("/search/title", async (req, res, next) => {
  try {
    const posts = await getPosts();
    const title = req.body.title?.trim().toLowerCase() || "";
    const results = posts.filter((post) =>
      post.title.toLowerCase().includes(title),
    );

    res.render("pages/search", {
      posts: results,
      categories: getCategories(posts),
    });
  } catch (error) {
    next(error);
  }
});

app.post("/search/category", async (req, res, next) => {
  try {
    const posts = await getPosts();
    const category = req.body.category || "";
    const results = posts.filter((post) =>
      (post.categories || []).includes(category),
    );

    res.render("pages/search", {
      posts: results,
      categories: getCategories(posts),
    });
  } catch (error) {
    next(error);
  }
});

app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).send("Something went wrong loading the feed.");
});

app.listen(port, () => {
  console.log(`Fact feed app running at http://localhost:${port}`);
});
