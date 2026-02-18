import express from "express";
import bookRoutes from "./routes/bookRoutes.js";

const app = express();
const PORT = 3000;

// Middleware JSON
app.use(express.json());

// Routes
app.use("/api/books", bookRoutes);

// route test
app.get("/", (req, res) => {
    res.json({ message: "Books API is running..." });
});

// start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
