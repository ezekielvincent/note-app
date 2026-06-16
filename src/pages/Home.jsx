import { useState } from "react";
import AddNoteModal from "../components/AddNoteModal";
import NotesGrid from "../components/NotesGrid";
import "./Home.css";

function Home() {
  const [showModal, setShowModal] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);

  const [notes, setNotes] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");

  const addNote = (newNote) => {
    const noteWithId = {
      ...newNote,
      _id: Date.now()
    };

    setNotes((prevNotes) => [...prevNotes, noteWithId]);
    setShowModal(false);
  };

  const deleteNote = (id) => {
    setNotes((prevNotes) =>
      prevNotes.filter((note) => note._id !== id)
    );
  };

  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="home">
      <div className="hero">
        <h1>📝 Smart Notes</h1>
        <p>Capture your ideas, tasks and important thoughts.</p>
      </div>

      {showWelcome && (
        <div className="welcome-card">
          <div>
            <h3>👋 Welcome to Smart Notes</h3>
            <p>
              Create, organize and manage your notes with ease.
            </p>
          </div>

          <button
            className="welcome-close"
            onClick={() => setShowWelcome(false)}
          >
            ✕
          </button>
        </div>
      )}

      <div className="search-container">
        <input
          type="text"
          placeholder="🔍 Search notes..."
          className="search-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {filteredNotes.length === 0 ? (
        <div className="empty-state">
          <h2>No Notes Found</h2>
          <p>
            Click the + button to create a note or try another search.
          </p>
        </div>
      ) : (
        <NotesGrid
          notes={filteredNotes}
          onDelete={deleteNote}
        />
      )}

      <button
        className="add-btn"
        onClick={() => setShowModal(true)}
      >
        +
      </button>

      {showModal && (
        <AddNoteModal
          onSave={addNote}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
}

export default Home;