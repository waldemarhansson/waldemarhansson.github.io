import useVideoQueue from './useVideoQueue'
import { useState } from 'react'
import './App.css'
import FirstVideo from './components/FirstVideo'
import { useEffect } from 'react'
import AboutMe from './components/AboutMe'
import StandingVideo from './components/StandingVideo'
import SingleLayingVideo from './components/SIngleLayingVideo'
import victorVideo1 from "./assets/victor1.mp4"
import victorVideo2 from "./assets/victor2.mp4"
import liggandevideo from './assets/video2.mp4'
import LayingVideoWithChoise from './components/LayingVideoWithChoise'
import imanDans from './assets/IMAN NEW WALD_02.mp4'
import imandLeende from './assets/IMAN NEW WALD_01.mp4'
import crawl from "./assets/crawl.mp4"
import InteractiveImage from './components/InteractiveImage'
import desktopLogo from './assets/welove.png'
import mobileLogo from './assets/weloveMobile.png'
import StandingImage from './components/StandingImage'
//hej
function App() {

  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 768);
  const portfolio = useVideoQueue(isDesktop);



  let vimeoreel916 = "https://vz-4ed57984-317.b-cdn.net/4f56d099-b80a-475e-9d87-b702da59c448/play_1080p.mp4"
  let vimeoreel169 = "https://vz-4ed57984-317.b-cdn.net/1ced6082-f097-4cde-9b21-5cf9f3b29764/play_1080p.mp4"

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 768);
    };




    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const videoSource = isDesktop ? vimeoreel169 : vimeoreel916;

  return (

    <div className="App" ref={portfolio}>
      <section id='section0'>

        <FirstVideo videoSource={videoSource} isDesktop={isDesktop} />
        <StandingImage />

      </section>


      {isDesktop ? (
        <section id="section1">
          <div >
            <StandingVideo video={"https://vz-4ed57984-317.b-cdn.net/f2b1976c-fcdb-41a3-9361-7e897b2ce71d/play_1080p.mp4"} />
          </div>
        </section>
      ) : (<section id="section1">
        <div></div>
      </section>
      )}



      {isDesktop ? (
        <section id="section3">
          <LayingVideoWithChoise aspectRatio="1 / 1" video={"https://vz-4ed57984-317.b-cdn.net/8249219c-8c12-4301-8ae2-cb406e604555/play_1080p.mp4"} />
          <SingleLayingVideo />
          <LayingVideoWithChoise video={"https://vz-4ed57984-317.b-cdn.net/a2a8fb15-2bb6-447e-bd51-f52498f048fd/play_1080p.mp4"} />
        </section>
      ) : (
        <section id="section4">
          <LayingVideoWithChoise aspectRatio="1 / 1" video={"https://vz-4ed57984-317.b-cdn.net/f2b1976c-fcdb-41a3-9361-7e897b2ce71d/play_1080p.mp4"} />
          <LayingVideoWithChoise aspectRatio="1 / 1" video={"https://vz-4ed57984-317.b-cdn.net/8249219c-8c12-4301-8ae2-cb406e604555/play_1080p.mp4"} />
          <SingleLayingVideo />

        </section>
      )}
      {isDesktop ? (<section id='aboutme'>
        <AboutMe />

      </section>) : (<section id='aboutme'>
        <AboutMe />

      </section>

      )}


    </div>


  )
}

export default App
