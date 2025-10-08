const noteModel = require("../models/NotesModel.js");
const express = require("express");
const noteRoutes = express.Router();

noteRoutes.post("/notes", async (req, res) => {
    // Validate request
    if (!req.body.content) {
        return res.status(400).send({
            message: "Note content can not be empty",
        });
    }

    const { noteTitle, noteDescription, priority } = req.body.content;

    const note = new noteModel({
        noteTitle,
        noteDescription,
        priority: priority || "MEDIUM",
    });

    const saveNote = await note.save();

    res.status(201).json({
        message: "Note created successfully",
        note: saveNote,
    });
});

noteRoutes.get("/notes", async (req, res) => {
    const notes = await noteModel.find().sort({ createdAt: -1 });
    res.status(200).json({
        message: "Notes retrieved successfully",
        count: notes.length,
        notes,
    });
});

//TODO - Retrieve a single Note with noteId
//http://mongoosejs.com/docs/api.html#findbyid_findById
noteRoutes.get("/notes/:noteId", async (req, res) => {
    // Validate request
    if (!req.body.content) {
        return res.status(400).send({
            message: "Note content can not be empty",
        });
    }

    const noteId = req.params.noteId;
    const note = await noteModel.findById(noteId);
    if (!note) {
        return res.status(404).send({
            message: "Note not found",
        });
    }
    res.status(200).json({
        message: "Note retrieved successfully",
        note,
    });
});

noteRoutes.put("/notes/:noteId", async (req, res) => {
    // Validate request
    if (!req.body.content) {
        return res.status(400).send({
            message: "Note content can not be empty",
        });
    }

    const noteId = req.params.noteId;
    const { noteTitle, noteDescription, priority } = req.body;
    const updatedNote = await noteModel.findByIdAndUpdate(
        noteId,
        { noteTitle, noteDescription, priority },
        {
            new: true,
            runValidators: true,
        },
    );
    if (!updatedNote) {
        return res.status(404).send({
            message: "Note not found",
        });
    }
    res.status(200).json({
        message: "Note updated successfully",
        note: updatedNote,
    });
});

noteRoutes.delete("/notes/:noteId", async (req, res) => {
    // Validate request
    if (!req.body.content) {
        return res.status(400).send({
            message: "Note content can not be empty",
        });
    }

    const noteId = req.params.noteId;
    const deletedNote = await noteModel.findByIdAndDelete(noteId);
    if (!deletedNote) {
        return res.status(404).send({
            message: "Note not found",
        });
    }
    res.status(200).json({
        message: "Note deleted successfully",
        note: deletedNote,
    });
});

module.exports = noteRoutes;
