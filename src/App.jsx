import { useEffect, useState } from 'react';

const assets = '/assets';
const portfolioVideos = [
  'project-video-1.mp4',
  'project-video-2.mp4',
  'project-video-3.mp4',
  'project-video-4.mp4',
  'project-video-5.mp4',
];

const galleryImages = [
  { src: `${assets}/profile.png`, alt: 'Portrait of Princess Moro' },
  { src: `${assets}/portfolio-3.jpg`, alt: 'Kitchen render with timber ceiling, open shelving and island' },
  { src: `${assets}/portfolio-4.jpg`, alt: 'Floor plan' },
  { src: `${assets}/portfolio-5.jpg`, alt: 'Furniture layout plan' },
  { src: `${assets}/portfolio-6.jpg`, alt: 'Section through the apartment' },
  { src: `${assets}/portfolio-7.jpg`, alt: 'Bedroom elevation' },
  { src: `${assets}/portfolio-8.jpg`, alt: 'Living area elevation' },
  { src: `${assets}/portfolio-9.jpg`, alt: 'Kitchen and living area render' },
  { src: `${assets}/portfolio-10.jpg`, alt: 'Bedroom render' },
  { src: `${assets}/portfolio-11.jpg`, alt: 'SketchUp kitchen and living model' },
  { src: `${assets}/portfolio-12.jpg`, alt: 'SketchUp bedroom and wardrobe model' },
  { src: `${assets}/additional-dining-model-1.jpg`, alt: 'Dining room design in SketchUp, view one' },
  { src: `${assets}/additional-dining-render-1.jpg`, alt: 'Rendered dining room with sculptural lighting and marble finishes' },
  { src: `${assets}/additional-exterior-render.jpg`, alt: 'Contemporary home exterior with landscaped entry' },
  { src: `${assets}/additional-dining-model-2.jpg`, alt: 'Dining room design in SketchUp, view two' },
  { src: `${assets}/additional-dining-render-2.jpg`, alt: 'Warm modern kitchen and bar counter render' },
  { src: `${assets}/additional-dining-render-3.jpg`, alt: 'Dining area and hallway interior render' },
  { src: `${assets}/additional-dining-detail.jpg`, alt: 'Dining room feature wall and display cabinet detail' },
  { src: `${assets}/additional-dining-render-4.jpg`, alt: 'Wide view of the completed dining room interior' },
];

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') || 'light');
  const [galleryIndex, setGalleryIndex] = useState(null);
  const [activeSection, setActiveSection] = useState('about');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height > 0 ? (window.scrollY / height) * 100 : 0);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach((section) => revealObserver.observe(section));

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(entry.target.id);
      });
    }, { rootMargin: '-30% 0px -60%', threshold: 0 });
    document.querySelectorAll('section[id]').forEach((section) => sectionObserver.observe(section));

    return () => {
      revealObserver.disconnect();
      sectionObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    if (galleryIndex === null) return;
    const handleKey = (event) => {
      if (event.key === 'Escape') setGalleryIndex(null);
      if (event.key === 'ArrowLeft') setGalleryIndex((galleryIndex - 1 + galleryImages.length) % galleryImages.length);
      if (event.key === 'ArrowRight') setGalleryIndex((galleryIndex + 1) % galleryImages.length);
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [galleryIndex]);

  const openImage = (image) => {
    const index = galleryImages.findIndex((item) => item.src === image);
    if (index >= 0) setGalleryIndex(index);
  };

  const navItems = [
    ['about', 'About'], ['project', 'Project'], ['plans', 'Plans'],
    ['renders', 'Renders'], ['model', '3D Model'], ['additional-projects', 'More Work'],
    ['videos', 'Videos'], ['contact', 'Contact'],
  ];

  return (
    <>
      <div id="scrollProgress" style={{ width: `${progress}%` }} />
      <header className="hero" id="top">
        <div className="t">
          <button className="portrait-button" onClick={() => openImage(`${assets}/profile.png`)}>
            <img className="me" src={`${assets}/profile.png`} alt="Portrait of Princess Moro" />
          </button>
          <h1>Princess Moro</h1>
          <p className="sub">Interior Design Portfolio</p>
          <p>Interior Design and Technology, Level 200</p>
          <p>Accra Technical University</p>
          <p className="application">Application for Industrial Attachment / Internship</p>
          <div className="cta">
            <a className="btn p" href="tel:+233544126303">Call</a>
            <a className="btn" href="https://wa.me/233544126303" target="_blank" rel="noreferrer">WhatsApp</a>
            <a className="btn" href="mailto:eliqueen518@gmail.com">Email</a>
          </div>
        </div>
        <div className="im" style={{ backgroundImage: `url(${assets}/portfolio-2.jpg)` }} role="img" aria-label="Rendered bedroom with built-in wardrobe and upholstered bed" />
      </header>

      <nav aria-label="Portfolio sections">
        {navItems.map(([id, label]) => (
          <a key={id} className={activeSection === id ? 'active' : ''} href={`#${id}`}>{label}</a>
        ))}
        <div className="nav-tools">
          <button id="themeToggle" type="button" aria-label="Switch theme" title="Switch theme" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
            {theme === 'dark' ? '☀' : '☾'}
          </button>
        </div>
      </nav>

      <main>
        <section id="about" className="reveal">
          <h2>About Me</h2>
          <div className="grid">
            <div>
              <p>Hi, I'm Princess Moro, a Level 200 student of Interior Design and Technology at Accra Technical University. I love turning small spaces into places that feel calm, comfortable and easy to live in.</p>
              <p>I'm at the start of my journey and I'm looking for an attachment where I can learn how real projects are run, and bring my energy and willingness to learn to your team.</p>
              <p>The project in this portfolio is my apartment design, from the first floor plan to the final renders. It taught me how much thought goes into fitting sleeping, working, cooking and relaxing into one compact space.</p>
            </div>
            <div className="card">
              <h3 className="first-heading">Skills</h3>
              <ul className="chips">
                {['Space planning and layout', 'Floor plans, sections and elevations', '3D modelling in SketchUp', 'Rendering and visualisation', 'Material and colour selection', 'Storage and joinery concepts', 'SketchUp', 'AutoCAD'].map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </div>
          </div>
        </section>

        <section id="project" className="reveal">
          <h2>Single Room Apartment</h2>
          <p className="lead">Academic design project | Accra Technical University</p>
          <div className="grid">
            <button className="image-button" onClick={() => openImage(`${assets}/portfolio-3.jpg`)}>
              <img src={`${assets}/portfolio-3.jpg`} alt="Kitchen render with timber ceiling, open shelving and island" />
            </button>
            <div>
              <h3 className="first-heading">Brief</h3>
              <p>A compact single room apartment, about 16.5 m by 5.8 m with a 3.0 m ceiling, where sleeping, working, cooking, dining and relaxing each have their own place.</p>
              <h3>Spaces designed</h3>
              <ul>{['Bedroom with built-in wardrobe', 'Workspace', 'Kitchen with island', 'Dining and living area', 'Bathroom, laundry and W/C', 'Terrace'].map((space) => <li key={space}>{space}</li>)}</ul>
              <h3>Design approach</h3>
              <p>Warm timber, white cabinetry and black stone worktops, with open shelving for character and full-height curtains to let in natural light.</p>
            </div>
          </div>
        </section>

        <section id="plans" className="reveal">
          <h2>Plans, Section and Elevations</h2>
          <p className="lead">Tap any drawing to enlarge.</p>
          {[
            [4, 'Floor plan', 'Floor plan: zoning of private, service and social areas'],
            [5, 'Furniture layout plan', 'Furniture layout plan: refined layout with dimensions and furniture placement'],
            [6, 'Section through the apartment', 'Section through the apartment'],
          ].map(([number, alt, caption]) => (
            <figure key={number}>
              <button className="image-button" onClick={() => openImage(`${assets}/portfolio-${number}.jpg`)}>
                <img src={`${assets}/portfolio-${number}.jpg`} alt={alt} />
              </button>
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
          <div className="two">
            {[['Bedroom elevation', 'Bedroom elevation', 7], ['Living area elevation', 'Living area elevation', 8]].map(([alt, caption, number]) => (
              <figure key={number}>
                <button className="image-button" onClick={() => openImage(`${assets}/portfolio-${number}.jpg`)}>
                  <img src={`${assets}/portfolio-${number}.jpg`} alt={alt} />
                </button>
                <figcaption>{caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="renders" className="reveal">
          <h2>Final Renders</h2>
          {[
            [9, 'Kitchen and living area render', 'Kitchen and living area: open plan with island, timber backsplash and open shelving'],
            [10, 'Bedroom render', 'Bedroom: built-in wardrobe, upholstered bed and full-height curtains'],
          ].map(([number, alt, caption]) => (
            <figure key={number}>
              <button className="image-button" onClick={() => openImage(`${assets}/portfolio-${number}.jpg`)}>
                <img src={`${assets}/portfolio-${number}.jpg`} alt={alt} />
              </button>
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
        </section>

        <section id="model" className="reveal">
          <h2>3D Modelling Process</h2>
          <p className="lead">I modelled the apartment in SketchUp to test the layout, storage and materials before producing the final renders.</p>
          <div className="two">
            {[['SketchUp kitchen and living model', 'Kitchen and living area model', 11], ['SketchUp bedroom and wardrobe model', 'Bedroom and wardrobe model', 12]].map(([alt, caption, number]) => (
              <figure key={number}>
                <button className="image-button" onClick={() => openImage(`${assets}/portfolio-${number}.jpg`)}>
                  <img src={`${assets}/portfolio-${number}.jpg`} alt={alt} />
                </button>
                <figcaption>{caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="additional-projects" className="reveal">
          <h2>Additional Projects</h2>
          <p className="lead">More interior and exterior design work, including SketchUp studies and finished visualisations.</p>
          <h3>Dining Room Design</h3>
          <div className="project-gallery">
            {[
              ['additional-dining-model-1.jpg', 'Dining room design in SketchUp, view one', 'Dining room concept model in SketchUp'],
              ['additional-dining-render-1.jpg', 'Rendered dining room with sculptural lighting and marble finishes', 'Dining room render with marble finishes and sculptural lighting'],
              ['additional-dining-model-2.jpg', 'Dining room design in SketchUp, view two', 'Second SketchUp view of the dining room'],
              ['additional-dining-render-2.jpg', 'Warm modern kitchen and bar counter render', 'Kitchen and bar counter render'],
              ['additional-dining-render-3.jpg', 'Dining area and hallway interior render', 'Dining area leading into the hallway'],
              ['additional-dining-detail.jpg', 'Dining room feature wall and display cabinet detail', 'Feature wall and display cabinet detail'],
              ['additional-dining-render-4.jpg', 'Wide view of the completed dining room interior', 'Wide view of the dining room'],
            ].map(([file, alt, caption]) => (
              <figure key={file}>
                <button className="image-button" onClick={() => openImage(`${assets}/${file}`)}>
                  <img src={`${assets}/${file}`} alt={alt} loading="lazy" />
                </button>
                <figcaption>{caption}</figcaption>
              </figure>
            ))}
          </div>
          <h3>Exterior Design</h3>
          <div className="project-gallery exterior-gallery">
            <figure>
              <button className="image-button" onClick={() => openImage(`${assets}/additional-exterior-render.jpg`)}>
                <img src={`${assets}/additional-exterior-render.jpg`} alt="Contemporary home exterior with landscaped entry" loading="lazy" />
              </button>
              <figcaption>Contemporary home exterior and landscaped entrance</figcaption>
            </figure>
          </div>
        </section>

        <section id="videos" className="reveal">
          <h2>Project Videos</h2>
          <p className="lead">Watch video walkthroughs of my design work.</p>
          <div className="video-grid">
            {portfolioVideos.map((video, index) => (
              <article className="video-card" key={video}>
                <video controls playsInline preload="metadata" aria-label={`Project walkthrough ${index + 1}`}>
                  <source src={`/videos/${video}`} type="video/mp4" />
                  Your browser does not support HTML video.
                </video>
                <h3>Project Walkthrough {index + 1}</h3>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="reveal">
          <h2>Let's Talk</h2>
          <p className="lead">Thank you for taking the time to look through my work. I would be grateful for the chance to learn from your team.</p>
          <div className="card contact">
            <a href="tel:+233544126303">Phone: 0544126303</a>
            <a href="https://wa.me/233544126303" target="_blank" rel="noreferrer">WhatsApp: 0544126303</a>
            <a href="mailto:eliqueen518@gmail.com">Email: eliqueen518@gmail.com</a>
            <a href="https://instagram.com/eli_que.en" target="_blank" rel="noreferrer">Instagram: @eli_que.en</a>
            <span>Labone, Accra</span>
          </div>
        </section>
      </main>

      <footer>© Princess Moro | Interior Design Portfolio</footer>
      {progress > 35 && (
        <button id="backToTop" type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>↑</button>
      )}

      {galleryIndex !== null && (
        <div id="lb" className="on" role="dialog" aria-modal="true" aria-label="Enlarged image" onClick={(event) => event.target === event.currentTarget && setGalleryIndex(null)}>
          <button id="lbClose" type="button" aria-label="Close" onClick={() => setGalleryIndex(null)}>×</button>
          <button id="lbPrev" type="button" aria-label="Previous image" onClick={() => setGalleryIndex((galleryIndex - 1 + galleryImages.length) % galleryImages.length)}>‹</button>
          <img src={galleryImages[galleryIndex].src} alt={galleryImages[galleryIndex].alt} />
          <button id="lbNext" type="button" aria-label="Next image" onClick={() => setGalleryIndex((galleryIndex + 1) % galleryImages.length)}>›</button>
        </div>
      )}
    </>
  );
}

export default App;
