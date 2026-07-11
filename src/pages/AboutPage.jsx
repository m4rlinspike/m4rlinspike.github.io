import React from 'react'
import MetaTags from '../components/MetaTags'
export default function AboutPage() {
  return (
    <section className="page page-about">
      <MetaTags title="About" description="A minimal profile for an anonymous archive of cybersecurity research." />

      <div className="about-grid">
        <img className="profile-photo" src="/dp.jpg" alt="A monochrome portrait of the archive owner" />

        <div className="about-copy">
          <p className="page-intro">This archive was not built to impress. It exists to record.</p>
          <h1>Marlinspikee</h1>
          <p>
            Hello, friend. You don’t know me, but I know you, your patterns, your 3am searches, the mask you wear. I'm not a hacker. I'm a mirror. I'm not sorry.
            
          </p>
          <p>
            Well if ur smart enough, then u can find the hidden exploits holoheeeheee!!
          </p>
        </div>
      </div>
    </section>
  )
}