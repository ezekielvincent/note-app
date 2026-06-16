import "./NoteCard.css";

function NoteCard({ note, onDelete }) {
  return (
    <div className="note-card">
      <h3>{note.title}</h3>

      <p>{note.content}</p>

      <button
        className="delete-btn"
        onClick={() => onDelete(note._id)}
      >
        Delete
      </button>
    </div>
  );
}

export default NoteCard;