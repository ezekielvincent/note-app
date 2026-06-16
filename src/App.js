import { useState } from "react";
import Navbar from "./components/Navbar";
import AddNoteModal from "./components/AddNoteModal";
import NotesGrid from "./components/NotesGrid";
import Home from "./pages/Home";

function App() {
  const [notes, setNotes] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const addNote = (newNote) => {
    setNotes([...notes, newNote]);
    setShowModal(false);
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note._id !== id));
  };

  return (
    <>
      <Navbar />

      <div className="container">
        <button className="add-btn" onClick={() => setShowModal(true)}>
          +
        </button>

        <NotesGrid notes={notes} onDelete={deleteNote} />

        {showModal && (
          <AddNoteModal onSave={addNote} onClose={() => setShowModal(false)} />
        )}
      </div>

       <Home />
    </>
  );
}

export default App;