
export default function Modal({ isOpen, onClose, title, children }) {
  if (!isOpen) return null;

  return (
    <div
      className="overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="modal" role="dialog" aria-modal="true">
        <div className="modal-header">
          <h2>{title}</h2>

          <button className="close" onClick={onClose}>
            ×
          </button>
        </div>

        {children}

        <button className="btn" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}
