import { useState } from "react";
import "./AddNoteModal.css";

function AddNoteModal({ onSave, onClose }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = () => {
    if (!title || !content) {
      alert("Please fill all fields");
      return;
    }

    onSave({
      title,
      content,
    });

    setTitle("");
    setContent("");
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>New Note</h2>

        <input
          type="text"
          placeholder="Note Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Write your note..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <div className="modal-buttons">
          <button onClick={handleSubmit}>
            Save Note
          </button>

          <button onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddNoteModal;