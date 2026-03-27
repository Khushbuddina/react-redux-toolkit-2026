import { createSlice, nanoid } from "@reduxjs/toolkit";

const loadNotes = () => {
  try {
    const data = localStorage.getItem("notes");
    return data ? JSON.parse(data) : [];
  } catch (error) {
    return [];
  }
};

const noteSlice = createSlice({
  name: "notes",
  initialState: {
    notes: loadNotes(),
    filter: "all",
  },
  reducers: {
    addNote: {
      reducer: (state, action) => {
        state.notes.push(action.payload);
      },
      prepare: (title, content) => ({
        payload: {
          id: nanoid(),
          title,
          content,
          important: false,
        },
      }),
    },
    deleteNote: (state, action) => {
      state.notes = state.notes.filter((note) => note.id !== action.payload);
    },

    editNote: (state, action) => {
      const { id, title, content } = action.payload;
      const note = state.notes.find((note) => note.id === id);

      if (note) {
        note.title = title;
        note.content = content;
      }
    },

    toggleImportant: (state, action) => {
      const note = state.notes.find((note) => note.id === action.payload);
      if (note) {
        note.important = !note.important;
      }
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
  },
});

export const { addNote, deleteNote, editNote, toggleImportant, setFilter } =
  noteSlice.actions;
export default noteSlice.reducer;
