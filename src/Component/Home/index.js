import {Link} from 'react-router-dom'
import Header from '../Header'
import './index.css'

const Home = props => {
  const onClickFindJobs = () => {
    const {history} = props
    history.replace('/jobs')
  }

  return (
    <>
      <Header />
      <div className="home-route">
        <ul className="details">
          <li>
            <h1 className="home-heading">Find The Job That Fits Your Life</h1>
          </li>
          <li>
            <p className="home-paragraph">
              Millions of people are searching for jobs, salary information,
              company reviews. Find the job that fitd for your abilities and
              potential
            </p>
          </li>
          <Link to="/jobs">
            <li>
              <button
                type="button"
                className="logout-desktop-btn"
                onClick={onClickFindJobs}
              >
                Find Jobs
              </button>
            </li>
          </Link>
        </ul>
      </div>
    </>
  )
}

export default Home
