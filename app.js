// STEP 8 — Create the app
import express from "express";
import notesRouter from "./api/notes.js";

const app = express();

// Logging middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.originalUrl}`);
  next();
});

// STEP 9 — Add body‑parsing middleware
app.use(express.json());

// STEP 10 USE THE ROUTER
app.use("/notes", notesRouter);

// ERROR HANDLER — MUST BE LAST
app.use((err, req, res, next) => {
  res.status(500).send("Sorry! Something went wrong :(");
});
export default app;
