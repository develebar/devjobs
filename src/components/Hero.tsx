import '../styles/hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h3>engineered for excellence</h3>
        <h2>Find your next <span>dev role</span></h2>

        <form className="hero-search">
          <div>
            <label htmlFor="jobTitle">
              <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M160-120q-33 0-56.5-23.5T80-200v-440q0-33 23.5-56.5T160-720h160v-80q0-33 23.5-56.5T400-880h160q33 0 56.5 23.5T640-800v80h160q33 0 56.5 23.5T880-640v440q0 33-23.5 56.5T800-120H160Zm240-600h160v-80H400v80Z" /></svg>
            </label>
            <input id="jobTitle" type="text" placeholder="Job title or keywords" />

          </div>


          <span>|</span>

          <div>
            <label>
              <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M536.5-503.5Q560-527 560-560t-23.5-56.5Q513-640 480-640t-56.5 23.5Q400-593 400-560t23.5 56.5Q447-480 480-480t56.5-23.5ZM480-80Q319-217 239.5-334.5T160-552q0-150 96.5-239T480-880q127 0 223.5 89T800-552q0 100-79.5 217.5T480-80Z" /></svg>
            </label>

            <select value='remoteAndCity'>
              <option value='remoteAndCity'>Remote or City</option>
              <option value='remote'>Remote</option>
              <option value='city'>City</option>
            </select>
          </div>

        </form>
      </div>

      <div className="hero-card">

      </div>
    </section>
  )
}