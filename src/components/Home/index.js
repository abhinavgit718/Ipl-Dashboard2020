// components/Home/index.js
import {Component} from 'react'
import Loader from 'react-loader-spinner'
import TeamCard from '../TeamCard'
import './index.css'

class Home extends Component {
  state = {teamsList: [], isLoading: true}

  componentDidMount() {
    this.getTeams()
  }

  getTeams = async () => {
    const res = await fetch('https://apis.ccbp.in/ipl')
    const data = await res.json()
    const updatedTeams = data.teams.map(team => ({
      id: team.id,
      name: team.name,
      teamImageUrl: team.team_image_url,
    }))
    this.setState({teamsList: updatedTeams, isLoading: false})
  }

  renderTeams = () => {
    const {teamsList} = this.state
    return (
      <ul className="teams-list">
        {teamsList.map(team => (
          <TeamCard key={team.id} team={team} />
        ))}
      </ul>
    )
  }

  render() {
    const {isLoading} = this.state
    return (
      <div className="home-bg">
        <div className="home-header">
          <img
            src="https://assets.ccbp.in/frontend/react-js/ipl-logo-img.png"
            alt="ipl logo"
            className="ipl-logo"
          />
          <h1>IPL Dashboard</h1>
        </div>
        {isLoading ? (
          <div className="loader" data-testid="loader">
            <Loader type="Oval" color="#fff" height={50} width={50} />
          </div>
        ) : (
          this.renderTeams()
        )}
      </div>
    )
  }
}

export default Home
