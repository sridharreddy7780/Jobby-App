import {Component} from 'react'
import Cookies from 'js-cookie'
import {BsFillBriefcaseFill, BsStarFill} from 'react-icons/bs'
import {MdLocationOn} from 'react-icons/md'
import Loader from 'react-loader-spinner'
import Header from '../Header'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class JobItemDetails extends Component {
  state = {
    jobsDetails: [],
    apiStatus: apiStatusConstants.initial,
    similarJobs: [],
    lifeAtCompany: [],
    skills: [],
  }

  componentDidMount() {
    this.getApiCall()
  }

  getApiCall = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params
    this.setState({
      apiStatus: apiStatusConstants.inProgress,
    })

    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = `https://apis.ccbp.in/jobs/${id}`
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const response = await fetch(apiUrl, options)

    if (response.ok === true) {
      const fetchedData = await response.json()
      const each1 = fetchedData.job_details
      const updatedData = {
        companyLogoUrl: each1.company_logo_url,
        companyWebsiteUrl: each1.company_website_url,
        employmentType: each1.employment_type,
        id: each1.id,
        jobDescription: each1.job_description,
        location: each1.location,
        packagePerAnnum: each1.package_per_annum,
        rating: each1.rating,
        title: each1.title,
        skills: each1.skills,
      }
      const updatedDataJobs = fetchedData.similar_jobs.map(each => ({
        companyLogoUrl: each.company_logo_url,
        employmentType: each.employment_type,
        id: each.id,
        jobDescription: each.job_description,
        location: each.location,
        rating: each.rating,
        title: each.title,
      }))

      const life = fetchedData.job_details.life_at_company
      const lifeAt = {
        lifeDescription: life.description,
        lifeImage: life.image_url,
      }

      const skill = fetchedData.job_details.skills
      const skillSet = skill.map(eachSkill => ({
        skillImageUrl: eachSkill.image_url,
        skillName: eachSkill.name,
      }))

      this.setState({
        jobsDetails: updatedData,
        similarJobs: updatedDataJobs,
        lifeAtCompany: lifeAt,
        skills: skillSet,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  similarjobsDetails = () => {
    const {similarJobs} = this.state
    return (
      <ul className="similar-jobs">
        {similarJobs.map(eachJob => (
          <li className="similar-container" key={eachJob.id}>
            <div className="logo-title-container">
              <img
                src={eachJob.companyLogoUrl}
                alt="similar job company logo"
                className="company-logo"
              />
              <div className="title-rating-container">
                <h1>{eachJob.title}</h1>
                <div className="rating-container">
                  <BsStarFill className="rating-icon" />
                  <p>{eachJob.rating}</p>
                </div>
              </div>
            </div>

            <h1>Description</h1>
            <p>{eachJob.jobDescription}</p>
            <p>{eachJob.location}</p>
            <p>{eachJob.employmentType}</p>
          </li>
        ))}
      </ul>
    )
  }

  renderSuccessCall = () => {
    const {jobsDetails, lifeAtCompany, skills} = this.state
    const {
      companyLogoUrl,
      companyWebsiteUrl,
      employmentType,
      id,
      jobDescription,
      location,
      packagePerAnnum,
      rating,
      title,
    } = jobsDetails

    return (
      <>
        <div className="job-detail-page">
          <div className="logo-title-location-container">
            <div className="logo-title-container">
              <img
                src={companyLogoUrl}
                alt="job details company logo"
                className="company-logo"
              />
              <div className="title-rating-container">
                <h1 className="title-heading">{title}</h1>
                <div className="rating-container">
                  <BsStarFill className="rating-icon" />
                  <p className="rating-heading">{rating}</p>
                </div>
              </div>
            </div>
            <div className="location-package-container">
              <div className="location-employee-container">
                <div className="location-container">
                  <MdLocationOn className="location-icon" />
                  <p className="location-heading">{location}</p>
                </div>
                <div className="employee-type-container">
                  <BsFillBriefcaseFill className="brief-case-icon" />
                  <p className="employee-type-heading">{employmentType}</p>
                </div>
              </div>
              <p className="package-heading">{packagePerAnnum}</p>
            </div>
          </div>
          <hr className="line" />
          <ul className="description-list">
            <li>
              <h1 className="description-heading">Description</h1>
            </li>
            <li>
              <a href={companyWebsiteUrl}>Visit</a>
            </li>
            <li>
              <p className="description-text">{jobDescription}</p>
            </li>
            <li>
              <h1>Skills</h1>
            </li>
          </ul>
          <ul className="unorder-list">
            {skills.map(eachItem => (
              <li className="skill-list" key={eachItem.skillName}>
                <img
                  src={eachItem.skillImageUrl}
                  alt={eachItem.skillName}
                  className="skill-image"
                />
                <p className="skill-name">{eachItem.skillName}</p>
              </li>
            ))}
          </ul>
          <h1>Life at Company</h1>
          <div className="life-at-company">
            <p>{lifeAtCompany.lifeDescription}</p>
            <img
              src={lifeAtCompany.lifeImage}
              alt="life at company"
              className="life-at-company-image"
            />
          </div>
        </div>

        <div>
          <h1>Similar Jobs</h1>
          <div className="similar-jobs-contaner-route">
            {this.similarjobsDetails()}
          </div>
        </div>
      </>
    )
  }

  renderLoaderCall = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderFailureCall = () => (
    <div className="failure-view">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
        className="jobs-failure-img"
      />
      <h1 className="jobs-failure-heading-text">Oops! Something Went Wrong</h1>
      <p className="jobs-failure-description">
        We cannot seem to find the page you are looking for.
      </p>
      <button
        data-testid="retryButton"
        type="button"
        onClick={this.getLatestJobs}
        className="jobs-failure-button"
      >
        Retry
      </button>
    </div>
  )

  renderAllJobs = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case 'SUCCESS':
        return this.renderSuccessCall()
      case 'FAILURE':
        return this.renderFailureCall()
      case 'IN_PROGRESS':
        return this.renderLoaderCall()
      default:
        return null
    }
  }

  render() {
    return (
      <div className="job_details-container">
        <Header />

        {this.renderAllJobs()}
      </div>
    )
  }
}

export default JobItemDetails
