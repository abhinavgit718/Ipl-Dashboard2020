// components/TeamCard/index.js
import {Link} from 'react-router-dom'
import './index.css'

const TeamCard = ({team}) => {
  const {id, name, teamImageUrl} = team
  return (
    <Link to={`/team-matches/${id}`} className="team-card-link">
      <li className="team-card">
        <img src={teamImageUrl} alt={name} className="team-logo" />
        <p>{name}</p>
      </li>
    </Link>
  )
}

export default TeamCard
