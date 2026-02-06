
import '../style.css';

import { useRef } from 'react';

const Form = ({ onSubmit }) => {
  const textareaRef = useRef(null);

  const handleKeyDown = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      // submit the form programmatically
      e.preventDefault();
      if (textareaRef.current) {
        // find the nearest form and submit via onSubmit
        const form = textareaRef.current.closest('form');
        if (form) {
          form.requestSubmit?.();
        }
      }
    }
  };

  return (
    <div className="form-container">
      <form onSubmit={onSubmit} className="form">
        <textarea
          ref={textareaRef}
          type="text"
          placeholder="Enter journal entry"
          className="textarea"
          onKeyDown={handleKeyDown}
        />
        <button
          type="submit"
          className="button"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default Form;