import Header from '../Header'

const NotFound = () => (
  <>
    <Header />
    <div>
      <img
        src="https://assets.ccbp.in/frontend/react-js/jobby-app-not-found-img.png"
        alt="not found"
        className="jobs-failure-img"
      />
      <h1 className="jobs-failure-heading-text">Page Not Found</h1>
      <p className="jobs-failure-description">
        We are sorry, the page you requested could not be found
      </p>
    </div>
  </>
)

export default NotFound
