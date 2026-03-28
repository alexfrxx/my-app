import { Link } from 'react-router-dom';

function Home() {
  return (
    <main className="page">
      <section className="hero">
        <ul className="main-list">
          <li className="card">
            <div className="card-info-wrap">
              <div className="card-title-wrap">
                <svg className="icon" width={30} height={30}>
                  <use href="#about-me"></use>
                </svg>
                <p className="card-title">About me</p>
              </div>
              <p className="card-title">
                Discover who I am, my skills, and my passion for creating
                interactive web experiences.
              </p>
            </div>
            <div className="link-wrap">
              <Link to="/about" className="card-link">
                <svg width={16} height={16}>
                  <use href="#link"></use>
                </svg>
                Let's go
              </Link>
            </div>
          </li>
          <li className="card">
            <div className="card-info-wrap">
              <div className="card-title-wrap">
                <svg className="icon" width={32} height={32}>
                  <use href="#experience"></use>
                </svg>
                <p className="card-title">Experience</p>
              </div>
              <p className="card-title">
                Here is my professional experience in web development.
              </p>
            </div>
            <div className="link-wrap">
              <Link to="/experience" className="card-link">
                <svg width={16} height={16}>
                  <use href="#link"></use>
                </svg>
                Let's go
              </Link>
            </div>
          </li>
          <li className="card">
            <div className="card-info-wrap">
              <div className="card-title-wrap">
                <svg className="icon" width={30} height={30}>
                  <use href="#github"></use>
                </svg>
                <p className="card-title">GitHub</p>
              </div>
              <p className="card-title">
                Here you can find a collection of my projects and experiments.
              </p>
            </div>
            <div className="link-wrap">
              <a
                href="https://github.com/alexfrxx"
                target="_blank"
                className="card-link"
              >
                <svg width={16} height={16}>
                  <use href="#link"></use>
                </svg>
                Let's go
              </a>
            </div>
          </li>
          <li className="card">
            <div className="card-info-wrap">
              <div className="card-title-wrap">
                <svg className="icon" width={40} height={40}>
                  <use href="#instagram"></use>
                </svg>
                <p className="card-title">Instagram</p>
              </div>
              <p className="card-title">
                My life in moments, plus some coding and web experiments.
              </p>
            </div>
            <div className="link-wrap">
              <a
                href="https://www.instagram.com/alexfrxx/"
                target="_blank"
                className="card-link"
              >
                <svg width={16} height={16}>
                  <use href="#link"></use>
                </svg>
                Let's go
              </a>
            </div>
          </li>
          <li className="card">
            <div className="card-info-wrap">
              <div className="card-title-wrap">
                <svg className="icon" width={40} height={40}>
                  <use href="#linkedin"></use>
                </svg>
                <p className="card-title">Linkedin</p>
              </div>
              <p className="card-title">
                See a collection of my recent projects where I build web
                interfaces, animations, and practical solutions.
              </p>
            </div>
            <div className="link-wrap">
              <a
                href="https://www.linkedin.com/in/aleksandrfrolov2809/"
                target="_blank"
                className="card-link"
              >
                <svg width={16} height={16}>
                  <use href="#link"></use>
                </svg>
                Let's go
              </a>
            </div>
          </li>
        </ul>
      </section>
    </main>
  );
}

export default Home;
