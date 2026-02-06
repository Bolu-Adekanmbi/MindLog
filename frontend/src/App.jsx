import { useState, useEffect } from 'react';
import Form from './components/Form.jsx';
import JournalPreview from './components/JournalPreview.jsx';
import journalService from './journalService.js';

const App = () => {
  const [entries, setEntries] = useState([]);

  useEffect(() => {
    journalService.getAll()
      .then(data => setEntries(data))
      .catch(error => console.error('Error fetching entries:', error));
  }, []);

  const formSubmit = (event) => {
    event.preventDefault();

    const formContent = event.target.elements[0].value;
    console.log('Form content:', formContent);

    const newEntry = {
      content: formContent,
      timestamp: new Date().toISOString()
    };

    journalService.create(newEntry)
      .then(createdEntry => {
        console.log('Journal entry created:', createdEntry);
        setEntries(entries.concat(createdEntry));
        event.target.reset();
      })
      .catch(error => {
        console.error('Error creating journal entry:', error);
      });
  };

  const deleteEntry = (id) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      journalService.deleteNote(id)
        .then(() => {
          setEntries(entries.filter(entry => entry.id !== id));
        })
        .catch(error => console.error('Error deleting entry:', error));
    }
  };

  return (
    <div>
      <JournalPreview entries={entries} onDelete={deleteEntry} setEntries={setEntries} />
      <Form onSubmit={formSubmit} />
    </div>

  );
};

export default App;