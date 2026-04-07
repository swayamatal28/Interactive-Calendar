import { useState, useEffect } from 'react'
import './Notes.css'

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
]

function Notes({ noteKey, currentNote, selectedRange, currentDate, onSave, onDelete }) {
  const [noteText, setNoteText] = useState(currentNote)
  const [isSaving, setIsSaving] = useState(false)

  // Update local state when note key changes
  useEffect(() => {
    setNoteText(currentNote)
  }, [currentNote, noteKey])

  const handleSave = () => {
    if (noteText.trim()) {
      setIsSaving(true)
      onSave(noteKey, noteText)
      setTimeout(() => setIsSaving(false), 500)
    }
  }

  const handleDelete = () => {
    if (currentNote) {
      onDelete(noteKey)
      setNoteText('')
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 's' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault()
      handleSave()
    }
  }

  const formatDateLabel = () => {
    if (selectedRange.start && selectedRange.end) {
      const startStr = selectedRange.start.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric' 
      })
      const endStr = selectedRange.end.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric' 
      })
      return `${startStr} - ${endStr}`
    }
    if (selectedRange.start) {
      return selectedRange.start.toLocaleDateString('en-US', { 
        month: 'long', 
        day: 'numeric',
        year: 'numeric'
      })
    }
    return `${MONTHS[currentDate.getMonth()]} ${currentDate.getFullYear()}`
  }

  const getNoteType = () => {
    if (selectedRange.start && selectedRange.end) return 'Date Range'
    if (selectedRange.start) return 'Single Date'
    return 'Monthly'
  }

  return (
    <div className="notes">
      <div className="notes-header">
        <div className="notes-title">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
            <polyline points="10 9 9 9 8 9" />
          </svg>
          <h3>Notes</h3>
        </div>
        <span className="note-type">{getNoteType()}</span>
      </div>

      <div className="notes-label">
        <span className="label-icon">📅</span>
        <span className="label-text">{formatDateLabel()}</span>
      </div>

      <div className="notes-content">
        <textarea
          className="notes-textarea"
          placeholder={`Write notes for ${formatDateLabel()}...`}
          value={noteText}
          onChange={(e) => setNoteText(e.target.value)}
          onKeyDown={handleKeyDown}
        />
      </div>

      <div className="notes-actions">
        <button 
          className={`save-btn ${isSaving ? 'saving' : ''}`} 
          onClick={handleSave}
          disabled={!noteText.trim()}
        >
          {isSaving ? (
            <>
              <svg className="spinner" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
              </svg>
              Saved!
            </>
          ) : (
            <>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
                <polyline points="17 21 17 13 7 13 7 21" />
                <polyline points="7 3 7 8 15 8" />
              </svg>
              Save
            </>
          )}
        </button>
        {currentNote && (
          <button className="delete-btn" onClick={handleDelete}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
            </svg>
            Delete
          </button>
        )}
      </div>

      <p className="notes-hint">
        💡 Tip: Press Ctrl+S to save quickly
      </p>
    </div>
  )
}

export default Notes
