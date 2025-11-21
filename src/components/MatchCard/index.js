// components/MatchCard/index.js
import './index.css'

const MatchCard = ({match}) => {
  const {competingTeam, competingTeamLogo, result, matchStatus} = match
  const statusClass = matchStatus === 'Won' ? 'won' : 'lost'

  return (
    <li className="match-card">
      <img src={competingTeamLogo} alt={`competing team ${competingTeam}`} className="match-logo" />
      <p className="match-team">{competingTeam}</p>
      <p className="match-result">{result}</p>
      <p className={`match-status ${statusClass}`}>{matchStatus}</p>
    </li>
  )
}

export default MatchCard

