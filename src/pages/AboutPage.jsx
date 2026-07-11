import React from 'react'
import MetaTags from '../components/MetaTags'

const interests = [
  'Defensive Security',
  'Detection Engineering',
  'DFIR',
  'Threat Hunting',
  'Malware Analysis',
  'Reverse Engineering',
  'Incident Response',
  'OSINT'
]

export default function AboutPage() {
  return (
    <section className="page page-about">
      <MetaTags title="About" description="A minimal profile for an anonymous archive of cybersecurity research." />

      <div className="about-grid">
        <img className="profile-photo" src="/dp.jpg" alt="A monochrome portrait of the archive owner" />

        <div className="about-copy">
          <p className="page-intro">This archive was not built to impress. It exists to record.</p>
          <h1>Marlin Spike</h1>
          <p className="role">Researcher · Analyst · Quiet observer</p>
          <p>
            The entries here are notes, investigations, and field observations gathered in the course of
            defensive work and incident review. The voice is sparse because the record is meant to be read
            without distraction.
          </p>
          <p>
            The interests are narrow, deliberate, and documented in the same tone as the rest of the archive.
          </p>

          <ul className="interest-list">
            {interests.map((interest) => (
              <li key={interest}>{interest}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}