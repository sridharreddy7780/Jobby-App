import {Link, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import './index.css'

const Header = props => {
  const onClickLogout = () => {
    const {history} = props
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  return (
    <nav className="header-component">
      <Link to="/">
        <img
          src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
          className="logo"
          alt="website logo"
        />
      </Link>
      <ul className="route-list">
        <Link to="/" className="link-desgin">
          <li className="lists">Home</li>
        </Link>
        <Link to="/jobs" className="link-desgin">
          <li className="lists">Jobs</li>
        </Link>
      </ul>
      <button
        type="button"
        className="logout-desktop-btn"
        onClick={onClickLogout}
      >
        Logout
      </button>
    </nav>
  )
}
export default withRouter(Header)
