import { useState, useEffect, useCallback } from 'react'
import Calendar from './components/Calendar/Calendar'
import HeroImage from './components/HeroImage/HeroImage'
import Notes from './components/Notes/Notes'
import ThemeToggle from './components/ThemeToggle/ThemeToggle'
import './App.css'

function App() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedRange, setSelectedRange] = useState({ start: null, end: null })
  const [notes, setNotes] = useState({})
  const [theme, setTheme] = useState('light')

  // Load notes and theme from localStorage
  useEffect(() => {
    const savedNotes = localStorage.getItem('calendarNotes')
    const savedTheme = localStorage.getItem('calendarTheme')
    
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes))
    }
    if (savedTheme) {
      setTheme(savedTheme)
    }
  }, [])

  // Save notes to localStorage
  useEffect(() => {
    localStorage.setItem('calendarNotes', JSON.stringify(notes))
  }, [notes])

  // Apply theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('calendarTheme', theme)
  }, [theme])

  const toggleTheme = useCallback(() => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light')
  }, [])

  const navigateMonth = useCallback((direction) => {
    setCurrentDate(prev => {
      const newDate = new Date(prev)
      newDate.setMonth(newDate.getMonth() + direction)
      return newDate
    })
  }, [])

  const goToToday = useCallback(() => {
    setCurrentDate(new Date())
    setSelectedRange({ start: null, end: null })
  }, [])

  const handleDateClick = useCallback((date) => {
    setSelectedRange(prev => {
      // If no start date selected, set it
      if (!prev.start) {
        return { start: date, end: null }
      }
      // If start date exists but no end date
      if (prev.start && !prev.end) {
        // If clicking before start date, make it new start
        if (date < prev.start) {
          return { start: date, end: prev.start }
        }
        // If clicking same date, toggle off
        if (date.getTime() === prev.start.getTime()) {
          return { start: null, end: null }
        }
        // Set end date
        return { start: prev.start, end: date }
      }
      // If both dates exist, start new selection
      return { start: date, end: null }
    })
  }, [])

  const clearSelection = useCallback(() => {
    setSelectedRange({ start: null, end: null })
  }, [])

  const handleNoteSave = useCallback((noteKey, noteText) => {
    setNotes(prev => ({
      ...prev,
      [noteKey]: noteText
    }))
  }, [])

  const handleNoteDelete = useCallback((noteKey) => {
    setNotes(prev => {
      const updated = { ...prev }
      delete updated[noteKey]
      return updated
    })
  }, [])

  // Generate note key from selected range or month
  const getNoteKey = () => {
    if (selectedRange.start && selectedRange.end) {
      return `${selectedRange.start.toISOString().split('T')[0]}_${selectedRange.end.toISOString().split('T')[0]}`
    }
    if (selectedRange.start) {
      return selectedRange.start.toISOString().split('T')[0]
    }
    return `month_${currentDate.getFullYear()}_${currentDate.getMonth()}`
  }

  const noteKey = getNoteKey()
  const currentNote = notes[noteKey] || ''

  return (
    <div className="app">
      <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
      
      <div className="calendar-container">
        {/* Hero Image Section - Top */}
        <HeroImage currentDate={currentDate} />
        
        {/* Bottom Section - Notes and Calendar */}
        <div className="bottom-section">
          {/* Notes Section - Left */}
          <Notes
            noteKey={noteKey}
            currentNote={currentNote}
            selectedRange={selectedRange}
            currentDate={currentDate}
            onSave={handleNoteSave}
            onDelete={handleNoteDelete}
          />
          
          {/* Calendar Section - Right */}
          <Calendar
            currentDate={currentDate}
            selectedRange={selectedRange}
            onDateClick={handleDateClick}
            onNavigate={navigateMonth}
            onGoToToday={goToToday}
            onClearSelection={clearSelection}
          />
        </div>
      </div>
    </div>
  )
}

export default App
