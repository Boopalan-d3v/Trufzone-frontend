interface SportCategoryBarProps {
  selectedSport: string;
  onSportChange: (sport: string) => void;
}

const sports = [
  { id: '', name: 'All', icon: '🏆' },
  { id: 'Football', name: 'Football', icon: '⚽' },
  { id: 'Cricket', name: 'Cricket', icon: '🏏' },
  { id: 'Tennis', name: 'Tennis', icon: '🎾' },
  { id: 'Badminton', name: 'Badminton', icon: '🏸' },
  { id: 'Basketball', name: 'Basketball', icon: '🏀' },
];

const SportCategoryBar = ({ selectedSport, onSportChange }: SportCategoryBarProps) => {
  return (
    <div className="sport-category-bar">
      <div className="sport-category-scroll">
        {sports.map((sport) => (
          <button
            key={sport.id}
            className={`sport-category-btn ${selectedSport === sport.id ? 'active' : ''}`}
            onClick={() => onSportChange(sport.id)}
          >
            <span className="sport-icon">{sport.icon}</span>
            <span className="sport-name">{sport.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default SportCategoryBar;
