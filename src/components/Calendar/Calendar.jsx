import { useMemo } from 'react'
import './Calendar.css'

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
]

function Calendar({ 
  currentDate, 
  selectedRange, 
  onDateClick, 
  onNavigate, 
  onGoToToday,
  onClearSelection 
}) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const calendarDays = useMemo(() => {
    const year = currentDate.getFullYear()
    const month = currentDate.getMonth()
    
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDay = firstDay.getDay()
    
    // Get days from previous month
    const prevMonthLastDay = new Date(year, month, 0).getDate()
    const prevMonthDays = []
    for (let i = startingDay - 1; i >= 0; i--) {
      prevMonthDays.push({
        date: new Date(year, month - 1, prevMonthLastDay - i),
        isCurrentMonth: false
      })
    }
    
    // Current month days
    const currentMonthDays = []
    for (let i = 1; i <= daysInMonth; i++) {
      currentMonthDays.push({
        date: new Date(year, month, i),
        isCurrentMonth: true
      })
    }
    
    // Next month days to fill the grid
    const totalDays = prevMonthDays.length + currentMonthDays.length
    const nextMonthDays = []
    const remainingDays = totalDays > 35 ? 42 - totalDays : 35 - totalDays
    for (let i = 1; i <= remainingDays; i++) {
      nextMonthDays.push({
        date: new Date(year, month + 1, i),
        isCurrentMonth: false
      })
    }
    
    return [...prevMonthDays, ...currentMonthDays, ...nextMonthDays]
  }, [currentDate])

  const isToday = (date) => {
    return date.getTime() === today.getTime()
  }

  const isSelected = (date) => {
    if (!selectedRange.start) return false
    const dateTime = date.getTime()
    const startTime = selectedRange.start.getTime()
    
    if (!selectedRange.end) {
      return dateTime === startTime
    }
    
    const endTime = selectedRange.end.getTime()
    return dateTime === startTime || dateTime === endTime
  }

  const isInRange = (date) => {
    if (!selectedRange.start || !selectedRange.end) return false
    const dateTime = date.getTime()
    const startTime = selectedRange.start.getTime()
    const endTime = selectedRange.end.getTime()
    return dateTime > startTime && dateTime < endTime
  }

  const isRangeStart = (date) => {
    return selectedRange.start && date.getTime() === selectedRange.start.getTime()
  }

  const isRangeEnd = (date) => {
    return selectedRange.end && date.getTime() === selectedRange.end.getTime()
  }

  const getDayClasses = (day) => {
    const classes = ['day']
    
    if (!day.isCurrentMonth) classes.push('other-month')
    if (isToday(day.date)) classes.push('today')
    if (isSelected(day.date)) classes.push('selected')
    if (isInRange(day.date)) classes.push('in-range')
    if (isRangeStart(day.date)) classes.push('range-start')
    if (isRangeEnd(day.date)) classes.push('range-end')
    if (day.date.getDay() === 0 || day.date.getDay() === 6) classes.push('weekend')
    
    return classes.join(' ')
  }

  const formatRangeDisplay = () => {
    if (!selectedRange.start) return null
    
    const formatDate = (date) => {
      return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric' 
      })
    }
    
    if (!selectedRange.end) {
      return formatDate(selectedRange.start)
    }
    
    return `${formatDate(selectedRange.start)} - ${formatDate(selectedRange.end)}`
  }

  const rangeDisplay = formatRangeDisplay()

  return (
    <div className="calendar">
      <div className="calendar-header">
        <div className="month-nav">
          <button 
            className="nav-btn" 
            onClick={() => onNavigate(-1)}
            aria-label="Previous month"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <h2 className="current-month">
            {MONTHS[currentDate.getMonth()]} {currentDate.getFullYear()}
          </h2>
          <button 
            className="nav-btn" 
            onClick={() => onNavigate(1)}
            aria-label="Next month"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
        <div className="header-actions">
          <button className="today-btn" onClick={onGoToToday}>
            Today
          </button>
        </div>
      </div>

      {rangeDisplay && (
        <div className="range-indicator">
          <span className="range-text">Selected: {rangeDisplay}</span>
          <button className="clear-btn" onClick={onClearSelection}>
            Clear
          </button>
        </div>
      )}

      <div className="calendar-grid">
        <div className="weekdays">
          {DAYS.map(day => (
            <div key={day} className="weekday">{day}</div>
          ))}
        </div>
        
        <div className="days">
          {calendarDays.map((day, index) => (
            <button
              key={index}
              className={getDayClasses(day)}
              onClick={() => onDateClick(day.date)}
              aria-label={day.date.toLocaleDateString()}
            >
              <span className="day-number">{day.date.getDate()}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="calendar-footer">
        <p className="hint">Click to select start date, click again for end date</p>
      </div>
    </div>
  )
}

export default Calendar
