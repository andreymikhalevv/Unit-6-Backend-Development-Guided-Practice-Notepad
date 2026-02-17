// TODO: this file :)
//Step 3 — Create and export a router
import express from "express";
import { getNotes, getNoteById, addNote } from "../db/notes.js";
//
//
//Step 4 — GET `/`
const router = express.Router();
router.get("/", (req, res) => {
  res.send(getNotes());
});
//
//Step 5 — POST `/`
router.post("/", (req, res) => {
  if (!req.body) {
    return res.status(400).send("Request must have a body.");
  }

  const { text } = req.body;

  if (!text) {
    return res.status(400).send("New note must have text.");
  }

  const newNote = addNote(text);
  res.status(201).send(newNote);
});

//
//
//Step 6 — GET `/:id`
router.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  const note = getNoteById(id);

  if (!note) {
    return res.status(404).send("Note not found.");
  }

  res.send(note);
});
//
//Step 7 — Export the router
export default router;
