// src/App.js

import React, { useState } from 'react';
import './App.css'; 

const NotesApp = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');
  const [notes, setNotes] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");
  const [editError, setEditError] = useState("");

  const handleTitleChange = (e) => {
    setTitle(e.target.value);
  };

  const handleContentChange = (e) => {
    setContent(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !content) {
      setError('Title and content cannot be empty.');
      return;
    }

    const newNote = {
      id: Date.now(),
      title,
      content,
    };
    
    setNotes([newNote, ...notes]);
    setError('');
    setTitle('');
    setContent('');
  };

  const handleDelete = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  const handleEdit = (note) => {
    setEditId(note.id);
    setEditTitle(note.title);
    setEditContent(note.content);
    setEditError("");
  };

  const handleEditSave = (id) => {
    if (!editTitle.trim() || !editContent.trim()) {
      setEditError("Title and content cannot be empty.");
      return;
    }
    setNotes(notes.map(note => note.id === id ? { ...note, title: editTitle, content: editContent } : note));
    setEditId(null);
    setEditTitle("");
    setEditContent("");
    setEditError("");
  };

  const handleEditCancel = () => {
    setEditId(null);
    setEditTitle("");
    setEditContent("");
    setEditError("");
  };

  return (
    <div className="container mt-5">
      <header className="mb-3">
        <h1 className="text-center display-4 fw-bold">Notes App.</h1>
        <div className="text-center text-secondary fs-5 mt-2">
          Total notes: {notes.length}
        </div>
      </header>
      <div className="card p-4 shadow-sm mb-4">
        <h2 className="mb-4 text-center">Add a New Note</h2>
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="title" className="form-label">Title</label>
            <input
              type="text"
              className="form-control"
              id="title"
              value={title}
              onChange={handleTitleChange}
            />
          </div>
          <div className="mb-3">
            <label htmlFor="content" className="form-label">Content</label>
            <textarea
              className="form-control"
              id="content"
              rows="3"
              value={content}
              onChange={handleContentChange}
            ></textarea>
          </div>
          <button type="submit" className="btn btn-primary w-100">Add Note</button>
        </form>
      </div>

      <div className="notes-list mt-5">
        <h2 className="mb-4 text-center">My Notes</h2>
        <div className="row row-cols-1 row-cols-md-3 g-4">
          {notes.length === 0 ? (
            <p className="text-center text-muted w-100">No notes yet. Add one above!</p>
          ) : (
            notes.map((note) => (
              <div className="col" key={note.id}>
                <div className="card h-100">
                  <div className="card-body">
                    {editId === note.id ? (
                      <>
                        {editError && <div className="alert alert-danger py-1">{editError}</div>}
                        <input
                          type="text"
                          className="form-control mb-2"
                          value={editTitle}
                          onChange={e => setEditTitle(e.target.value)}
                          placeholder="Title"
                        />
                        <textarea
                          className="form-control mb-2"
                          value={editContent}
                          onChange={e => setEditContent(e.target.value)}
                          rows="3"
                          placeholder="Content"
                        />
                        <div className="d-flex gap-2">
                          <button className="btn btn-success btn-sm" onClick={() => handleEditSave(note.id)}>
                            Save
                          </button>
                          <button className="btn btn-secondary btn-sm" onClick={handleEditCancel}>
                            Cancel
                          </button>
                        </div>
                      </>
                    ) : (
                      <>
                        <h5 className="card-title">{note.title}</h5>
                        <p className="card-text">{note.content}</p>
                        <div className="d-flex gap-2 mt-3">
                          <button 
                            className="btn btn-primary btn-sm"
                            onClick={() => handleEdit(note)}
                          >
                            Edit
                          </button>
                          <button 
                            className="btn btn-danger btn-sm"
                            onClick={() => handleDelete(note.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default NotesApp;