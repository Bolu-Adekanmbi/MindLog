
import { DndContext, closestCenter } from '@dnd-kit/core';
import { SortableContext, rectSortingStrategy, arrayMove } from '@dnd-kit/sortable';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import '../style.css';

const SortableItem = ({ id, children }) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      {children}
    </div>
  );
};

const JournalPreview = ({ entries, onDelete, setEntries }) => {
  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (active.id !== over.id) {
      const oldIndex = entries.findIndex((item) => item.id === active.id);
      const newIndex = entries.findIndex((item) => item.id === over.id);

      setEntries(arrayMove(entries, oldIndex, newIndex));
    }
  };

  return (
    <div className="preview-container">
      <h2>Journal Entries</h2>
      <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={entries.map((entry) => entry.id)} strategy={rectSortingStrategy}>
          <div className="preview-grid">
            {entries.map((entry) => (
              <SortableItem key={entry.id} id={entry.id}>
                <div className="preview-card">
                  <div className="delete-hotspot" />
                  <button
                    className="delete-btn"
                    onPointerDown={(e) => { e.stopPropagation(); e.preventDefault(); }}
                    onMouseDown={(e) => e.stopPropagation()}
                    onMouseUp={(e) => e.stopPropagation()}
                    onClick={(e) => { e.stopPropagation(); onDelete(entry.id); }}
                  >
                    ×
                  </button>
                  <p className="preview-content">
                    {entry.content.length > 100 ? entry.content.substring(0, 100) + '...' : entry.content}
                  </p>
                  <small className="preview-timestamp">
                    {new Date(entry.timestamp).toLocaleString()}
                  </small>
                </div>
              </SortableItem>
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
};

export default JournalPreview;
