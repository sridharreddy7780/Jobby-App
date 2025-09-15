import {BsSearch} from 'react-icons/bs'

import './index.css'

const FiltersGroup = props => {
  const {
    getjobsList,
    searchInput,
    employmentTypesList,
    salaryRangesList,
    changeSalary,
    changeEmployeeList,
  } = props

  const onChangeSearchInput = event => {
    const {changeSearchInput} = props
    changeSearchInput(event)
  }

  const onEnterSearchInput = event => {
    if (event.key === 'Enter') {
      getjobsList()
    }
  }

  const renderSearchInput = () => (
    <div className="search-input-container">
      <input
        type="search"
        className="search-input"
        placeholder="Search"
        value={searchInput}
        onChange={onChangeSearchInput}
        onKeyDown={onEnterSearchInput}
      />
      <button
        type="button"
        id="searchButton"
        className="search-button-container"
        onClick={getjobsList}
      >
        <BsSearch className="search-icon" />
      </button>
    </div>
  )

  const onSelectEmployeeType = event => {
    changeEmployeeList(event.target.id)
    console.log(event.target.id)
  }

  const renderTypeOfEmployment = () => (
    <div className="employment-type-container">
      <h1 className="employment-type-heading">Type of Employment</h1>
      <ul className="employment-type-list-container">
        {employmentTypesList.map(eachEmployeeType => (
          <li className="employee-item" key={eachEmployeeType.employmentTypeId}>
            <input
              type="checkbox"
              id={eachEmployeeType.employmentTypeId}
              onChange={onSelectEmployeeType}
            />
            <label
              htmlFor={eachEmployeeType.employmentTypeId}
              className="check-label"
            >
              {eachEmployeeType.label}
            </label>
          </li>
        ))}
      </ul>
    </div>
  )

  const onClickSalary = event => {
    changeSalary(event.target.id)
    console.log(event.target.id)
  }

  const renderSalaryRange = () => (
    <div className="salary-range-container">
      <h1 className="salary-range-heading">Salary Range</h1>
      <ul className="salary-range-list-container">
        {salaryRangesList.map(eachSalary => (
          <li className="salary-item" key={eachSalary.salaryRangeId}>
            <input
              type="radio"
              id={eachSalary.salaryRangeId}
              name="salary"
              className="check-input"
              onClick={onClickSalary}
            />
            <label htmlFor={eachSalary.salaryRangeId} className="check-label">
              {eachSalary.label}
            </label>
          </li>
        ))}
      </ul>
    </div>
  )

  return (
    <div className="filters-group-container">
      {renderSearchInput()}
      <hr className="horizontal-line" />
      {renderTypeOfEmployment()}
      <hr className="horizontal-line" />
      {renderSalaryRange()}
    </div>
  )
}

export default FiltersGroup
