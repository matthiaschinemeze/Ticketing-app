
import { Link } from 'react-router-dom'
// import HeroWave from '../assets/hero-wave.svg'  you can import as string via bundler or use <img>


export default function Landing(){
  return (
    <section className="hero">
      <div className="container-inner">
        <div className="hero-content">
           <b>TickBridge</b> <span>
        is the next-generation 
      ticketing platform 
      <br />Built for efficiency -
       manage, sell, and scan tickets effortlessly with real-time 
       insights and enterprise-grade performance.
      </span>
          <div className="hero-cta">
            
            <Link to="/auth/signup" className="get-started">Get Started</Link>
          </div>
        </div>

        <div className="hero-decor">
          {/* decorative circle via CSS or SVG positioned overlapping */}
          <div className="circle large" aria-hidden="true" />
          <div className="circle small" aria-hidden="true" />
        </div>
      </div>

      {/* <div className="hero-wave" aria-hidden="true" dangerouslySetInnerHTML={{__html: require('../assets/hero-wave.svg').default}} /> */}
    </section>
  )
}