import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addNote,
  deleteNote,
  editNote,
  setFilter,
  toggleImportant,
} from "../Slice/noteSlice";

function NotesApp() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editId, setEditId] = useState(null);

  const { notes, filter } = useSelector((state) => state.notes);
  const dispatch = useDispatch();

  const filteredNotes = notes.filter((note) => {
    if (filter === "important") return note.important;
    if (filter === "normal") return !note.important;
    return true;
  });

  const handleEdit = (id) => {
    const note = notes.find((n) => n.id === id);
    if (note) {
      setTitle(note.title);
      setContent(note.content);
      setEditId(id);
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">📝 Notes App</h2>

      <div className="card p-3 mb-4 shadow">
        <input
          className="form-control mb-2"
          placeholder="Title"
          value={title}
          required
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="form-control mb-2"
          placeholder="Content"
          rows={7}
          value={content}
          required
          onChange={(e) => setContent(e.target.value)}
        />

        <button
          className="btn btn-primary"
          onClick={() => {
            const wordCount = title
              .trim()
              .split(" ")
              .filter((word) => word !== "").length;

            if (wordCount < 5) {
              alert("⚠️ At least 5 words required");
              return;
            }

            if (editId) {
              dispatch(editNote({ id: editId, title, content }));
              setEditId(null);
            } else {
              dispatch(addNote(title, content));
            }

            setTitle("");
            setContent("");
          }}
        >
          {editId ? "Update Note" : "Add Note"}
        </button>
      </div>

      <div className="mb-3 text-center">
        <button
          className="btn btn-secondary me-2"
          onClick={() => dispatch(setFilter("all"))}
        >
          All
        </button>
        <button
          className="btn btn-warning me-2"
          onClick={() => dispatch(setFilter("important"))}
        >
          Important
        </button>
        <button
          className="btn btn-dark"
          onClick={() => dispatch(setFilter("normal"))}
        >
          Normal
        </button>
      </div>

      <div className="row">
        {filteredNotes.map((note) => (
          <div className="col-md-4 mb-3" key={note.id}>
            <div className="card shadow-sm p-3">
              <h5>
                {note.title} {note.important && "⭐"}
              </h5>
              <p>{note.content}</p>

              <div className="d-flex justify-content-center mt-4">
                <button
                  className="btn btn-sm btn-outline-warning me-2"
                  onClick={() => dispatch(toggleImportant(note.id))}
                >
                  ⭐
                </button>

                <button
                  className="btn btn-sm btn-outline-danger me-2"
                  onClick={() => dispatch(deleteNote(note.id))}
                >
                  Delete
                </button>
                <button
                  className="btn btn-sm btn-outline-primary"
                  onClick={() => handleEdit(note.id)}
                >
                  Edit
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default NotesApp;
