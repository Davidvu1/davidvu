import React from 'react'
import './Technologies.css'
import IconCloud from '../IconCloud/IconCloud'
import Technology_Data from '../../assets/technology_data'

const Technologies = () => {
  return (
    <section className="technologies-section">
      <div className="technologies-inner">
        <div className="technologies-content">
          <div className="technologies-header">
            <h2 className="technologies-title">Tech Stack</h2>
            <p className="technologies-subtitle">Technologies I have used.</p>
          </div>

          <ul className="technologies-list">
            {Technology_Data.map(({ name, icon }) => (
              <li key={name} className="technologies-item">
                <img src={icon} alt="" className="technologies-item-icon" />
                <span className="technologies-item-name">{name}</span>
              </li>
            ))}
          </ul>
        </div>

        <IconCloud icons={Technology_Data} />
      </div>
    </section>
  )
}

export default Technologies
