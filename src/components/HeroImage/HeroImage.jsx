import './HeroImage.css'

// Beautiful seasonal/monthly images from Unsplash
const MONTH_IMAGES = {
  0: 'https://images.unsplash.com/photo-1491002052546-bf38f186af56?w=800&h=400&fit=crop', // January - Winter
  1: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=800&h=400&fit=crop', // February - Love/Hearts
  2: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800&h=400&fit=crop', // March - Spring flowers
  3: 'https://images.unsplash.com/photo-1462275646964-a0e3571f4f20?w=800&h=400&fit=crop', // April - Rain/Nature
  4: 'https://images.unsplash.com/photo-1495107334309-fcf20504a5ab?w=800&h=400&fit=crop', // May - Flowers
  5: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=400&fit=crop', // June - Beach/Summer
  6: 'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=800&h=400&fit=crop', // July - Fireworks/Summer
  7: 'https://images.unsplash.com/photo-1534088568595-a066f410bcda?w=800&h=400&fit=crop', // August - Sunflowers
  8: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=400&fit=crop', // September - Fall
  9: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=400&fit=crop', // October - Mountains/Autumn
  10: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&h=400&fit=crop', // November - Cozy
  11: 'https://images.unsplash.com/photo-1482517967863-00e15c9b44be?w=800&h=400&fit=crop', // December - Winter/Holiday
}

const MONTH_CAPTIONS = {
  0: 'Fresh Beginnings',
  1: 'Season of Love',
  2: 'Spring Awakening',
  3: 'April Showers',
  4: 'May Flowers',
  5: 'Summer Vibes',
  6: 'Endless Summer',
  7: 'Golden Days',
  8: 'Autumn Begins',
  9: 'Fall Colors',
  10: 'Cozy Moments',
  11: 'Winter Magic',
}

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
]

function HeroImage({ currentDate }) {
  const month = currentDate.getMonth()
  const year = currentDate.getFullYear()
  const imageUrl = MONTH_IMAGES[month]
  const caption = MONTH_CAPTIONS[month]

  return (
    <div className="hero-image">
      <div 
        className="image-container"
        style={{ backgroundImage: `url(${imageUrl})` }}
      >
        <div className="image-overlay">
          <div className="hero-content">
            <span className="hero-year">{year}</span>
            <h1 className="hero-month">{MONTHS[month]}</h1>
            <p className="hero-caption">{caption}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HeroImage
