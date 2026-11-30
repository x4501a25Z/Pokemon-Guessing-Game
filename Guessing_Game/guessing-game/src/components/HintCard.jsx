import './HintCard.scss';

const HintCard = ({ level, text, isActive, isRevealed }) => {
  return (
    <div className={`hint-card ${isRevealed ? 'flipped' : ''} ${isActive ? 'active' : 'locked'}`}>
      <div className="card-inner">
        {/* FRONT: The "Locked" state */}
        <div className="card-front">
          <span>Hint #{level}</span>
          
        </div>
        
        {/* BACK: The revealed data or the 'X' */}
        <div className="card-back">
          {/* If revealed and was a failed attempt, show an X overlay */}
          {!isActive && isRevealed && <div className="fail-x">X</div>}
          <p>{text}</p>
        </div>
      </div>
    </div>
  );
};

export default HintCard;