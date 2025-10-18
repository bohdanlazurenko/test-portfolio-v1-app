export default function Page() {
  const [activeTab, setActiveTab] = useState('all');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const projects = [
    { id: 1, title: 'E-Commerce Platform', category: 'web', description: 'Modern shopping experience with React', image: 'https://picsum.photos/seed/project1/400/300' },
    { id: 2, title: 'Mobile Banking App', category: 'mobile', description: 'Secure financial management solution', image: 'https://picsum.photos/seed/project2/400/300' },
    { id: 3, title: 'AI Dashboard', category: 'web', description: 'Data visualization with machine learning', image: 'https://picsum.photos/seed/project3/400/300' },
    { id: 4, title: 'Social Media App', category: 'mobile', description: 'Connect and share with friends', image: 'https://picsum.photos/seed/project4/400/300' },
    { id: 5, title: 'Cloud Infrastructure', category: 'cloud', description: 'Scalable server solutions', image: 'https://picsum.photos/seed/project5/400/300' },
    { id: 6, title: 'Healthcare Portal', category: 'web', description: 'Patient management system', image: 'https://picsum.photos/seed/project6/400/300' }
  ];

  const skills = [
    { name: 'React', level: 90 },
    { name: 'Next.js', level: 85 },
    { name: 'TypeScript', level: 80 },
    { name: 'Node.js', level: 75 },
    { name: 'Python', level: 70 },
    { name: 'AWS', level: 65 }
  ];

  const testimonials = [
    { id: 1, name: 'Sarah Johnson', role: 'CEO at TechCorp', text: 'Outstanding work and professional attitude. Delivered beyond expectations!' },
    { id: 2, name: 'Mike Chen', role: 'Product Manager', text: 'Excellent communication and technical skills. Highly recommend!' },
    { id: 3, name: 'Emily Davis', role: 'Startup Founder', text: 'Transformed our ideas into reality. Amazing developer!' }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  const filteredProjects = activeTab === 'all' 
    ? projects 
    : projects.filter(p => p.category === activeTab);

  return (
    <div style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif' }}>
      {/* Navigation */}
      <nav style={{
        position: 'fixed',
        top: 0,
        width: '100%',
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(10px)',
        zIndex: 1000,
        boxShadow: '0 2px 20px rgba(0,0,0,0.1)'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '1rem 2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Generated App
          </div>
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            style={{ 
              display: window.innerWidth <= 768 ? 'block' : 'none',
              background: 'none',
              border: 'none',
              fontSize: '1.5rem',
              cursor: 'pointer'
            }}
          >
            ☰
          </button>
          <div style={{
            display: window.innerWidth <= 768 ? (isMenuOpen ? 'flex' : 'none') : 'flex',
            flexDirection: window.innerWidth <= 768 ? 'column' : 'row',
            gap: '2rem',
            position: window.innerWidth <= 768 ? 'absolute' : 'static',
            top: '100%',
            left: 0,
            right: 0,
            background: 'white',
            padding: window.innerWidth <= 768 ? '1rem 2rem' : '0',
            boxShadow: window.innerWidth <= 768 ? '0 2px 10px rgba(0,0,0,0.1)' : 'none'
          }}>
            {['Home', 'About', 'Services', 'Portfolio', 'Skills', 'Contact'].map(item => (
              <a 
                key={item}
                href={`#${item.toLowerCase()}`}
                style={{ 
                  textDecoration: 'none', 
                  color: '#4a5568',
                  fontWeight: '500',
                  transition: 'color 0.3s',
                  ':hover': { color: '#667eea' }
                }}
                onClick={() => setIsMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        textAlign: 'center',
        padding: '2rem',
        marginTop: '60px'
      }}>
        <div style={{ maxWidth: '800px' }}>
          <h1 style={{ fontSize: '3rem', marginBottom: '1rem', animation: 'fadeInUp 1s' }}>
            Welcome to Generated App
          </h1>
          <p style={{ fontSize: '1.5rem', marginBottom: '2rem', opacity: 0.9 }}>
            Creating Digital Excellence Through Innovation
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button style={{
              padding: '1rem 2rem',
              background: 'white',
              color: '#667eea',
              border: 'none',
              borderRadius: '50px',
              fontSize: '1rem',
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: 'transform 0.3s, box-shadow 0.3s',
              boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
            }} onMouseOver={(e) => { e.target.style.transform = 'translateY(-2px)'; e.target.style.boxShadow = '0 6px 20px rgba(0,0,0,0.3)'; }} onMouseOut={(e) => { e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)'; }}>
              View Portfolio
            </button>
            <button style={{
              padding: '1rem 2rem',
              background: 'transparent',
              color: 'white',
              border: '2px solid white',
              borderRadius: '50px',
              fontSize: '1rem',
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: 'background 0.3s, transform 0.3s'
            }} onMouseOver={(e) => { e.target.style.background = 'white'; e.target.style.color = '#667eea'; e.target.style.transform = 'translateY(-2px)'; }} onMouseOut={(e) => { e.target.style.background = 'transparent'; e.target.style.color = 'white'; e.target.style.transform = 'translateY(0)'; }}>
              Contact Us
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" style={{ padding: '4rem 2rem', background: '#f7fafc' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '3rem', color: '#2d3748' }}>
            About Us
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <div style={{ padding: '2rem', background: 'white', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🚀</div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#4a5568' }}>Innovation First</h3>
              <p style={{ color: '#718096', lineHeight: '1.6' }}>
                We push boundaries and explore new technologies to deliver cutting-edge solutions that drive business growth.
              </p>
            </div>
            <div style={{ padding: '2rem', background: 'white', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>💡</div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#4a5568' }}>Creative Solutions</h3>
              <p style={{ color: '#718096', lineHeight: '1.6' }}>
                Our team combines creativity with technical expertise to solve complex problems and create memorable experiences.
              </p>
            </div>
            <div style={{ padding: '2rem', background: 'white', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎯</div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#4a5568' }}>Results Driven</h3>
              <p style={{ color: '#718096', lineHeight: '1.6' }}>
                We focus on delivering measurable results that exceed expectations and help our clients achieve their goals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" style={{ padding: '4rem 2rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '3rem', color: '#2d3748' }}>
            Our Services
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            {['Web Development', 'Mobile Apps', 'Cloud Solutions', 'UI/UX Design', 'Consulting', 'Maintenance'].map((service, index) => (
              <div key={index} style={{
                padding: '2rem',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                borderRadius: '10px',
                textAlign: 'center',
                transform: 'translateY(0)',
                transition: 'transform 0.3s, box-shadow 0.3s',
                cursor: 'pointer'
              }} onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = '0 10px 30px rgba(102, 126, 234, 0.4)'; }} onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}>
                <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>{['🌐', '📱', '☁️', '🎨', '💼', '🔧'][index]}</div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{service}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" style={{ padding: '4rem 2rem', background: '#f7fafc' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '3rem', color: '#2d3748' }}>
            Portfolio
          </h2>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
            {['all', 'web', 'mobile', 'cloud'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  padding: '0.5rem 1.5rem',
                  background: activeTab === tab ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'white',
                  color: activeTab === tab ? 'white' : '#4a5568',
                  border: 'none',
                  borderRadius: '25px',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  transition: 'transform 0.3s, box-shadow 0.3s',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
                }}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
            {filteredProjects.map(project => (
              <div key={project.id} style={{
                background: 'white',
                borderRadius: '10px',
                overflow: 'hidden',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                transition: 'transform 0.3s, box-shadow 0.3s',
                cursor: 'pointer'
              }} onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.2)'; }} onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)'; }}>
                <img src={project.image} alt={project.title} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                <div style={{ padding: '1.5rem' }}>
                  <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem', color: '#2d3748' }}>{project.title}</h3>
                  <p style={{ color: '#718096', marginBottom: '1rem' }}>{project.description}</p>
                  <span style={{
                    display: 'inline-block',
                    padding: '0.25rem 0.75rem',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white',
                    borderRadius: '15px',
                    fontSize: '0.8rem',
                    fontWeight: 'bold'
                  }}>
                    {project.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" style={{ padding: '4rem 2rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '3rem', color: '#2d3748' }}>
            Our Expertise
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {skills.map(skill => (
              <div key={skill.name} style={{ background: 'white', padding: '1.5rem', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span style={{ fontWeight: 'bold', color: '#4a5568' }}>{skill.name}</span>
                  <span style={{ color: '#667eea', fontWeight: 'bold' }}>{skill.level}%</span>
                </div>
                <div style={{
                  height: '10px',
                  background: '#e2e8f0',
                  borderRadius: '5px',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    height: '100%',
                    width: `${skill.level}%`,
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    borderRadius: '5px',
                    transition: 'width 1s ease-in-out'
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" style={{ padding: '4rem 2rem', background: '#f7fafc' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '3rem', color: '#2d3748' }}>
            Client Testimonials
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {testimonials.map(testimonial => (
              <div key={testimonial.id} style={{
                background: 'white',
                padding: '2rem',
                borderRadius: '10px',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                position: 'relative'
              }}>
                <div style={{ fontSize: '3rem', color: '#667eea', opacity: 0.2, position: 'absolute', top: '1rem', left: '1rem' }}>
                  "
                </div>
                <p style={{ color: '#4a5568', lineHeight: '1.6', marginBottom: '1.5rem', fontStyle: 'italic' }}>
                  {testimonial.text}
                </p>
                <div>
                  <div style={{ fontWeight: 'bold', color: '#2d3748' }}>{testimonial.name}</div>
                  <div style={{ color: '#718096', fontSize: '0.9rem' }}>{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" style={{ padding: '4rem 2rem' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '3rem', color: '#2d3748' }}>
            Get In Touch
          </h2>
          <form onSubmit={handleSubmit} style={{ background: 'white', padding: '2rem', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: '#4a5568', fontWeight: 'bold' }}>
                Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '2px solid #e2e8f0',
                  borderRadius: '5px',
                  fontSize: '1rem',
                  transition: 'border-color 0.3s'
                }}
                onFocus={(e) => { e.target.style.borderColor = '#667eea'; }}
                onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; }}
              />
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: '#4a5568', fontWeight: 'bold' }}>
                Email
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '2px solid #e2e8f0',
                  borderRadius: '5px',
                  fontSize: '1rem',
                  transition: 'border-color 0.3s'
                }}
                onFocus={(e) => { e.target.style.borderColor = '#667eea'; }}
                onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; }}
              />
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: '#4a5568', fontWeight: 'bold' }}>
                Message
              </label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                required
                rows={5}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '2px solid #e2e8f0',
                  borderRadius: '5px',
                  fontSize: '1rem',
                  resize: 'vertical',
                  transition: 'border-color 0.3s'
                }}
                onFocus={(e) => { e.target.style.borderColor = '#667eea'; }}
                onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; }}
              />
            </div>
            <button
              type="submit"
              style={{
                width: '100%',
                padding: '1rem',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                fontSize: '1.1rem',
                fontWeight: 'bold',
                cursor: 'pointer',
                transition: 'transform 0.3s, box-shadow 0.3s',
                boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)'
              }}
              onMouseOver={(e) => { e.target.style.transform = 'translateY(-2px)'; e.target.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.6)'; }}
              onMouseOut={(e) => { e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.4)'; }}
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: '#2d3748', color: 'white', padding: '2rem', textAlign: 'center' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>
            Generated App
          </div>
          <p style={{ marginBottom: '1rem', opacity: 0.8 }}>
            Creating Digital Excellence Through Innovation
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '1rem' }}>
            {['Twitter', 'LinkedIn', 'GitHub', 'Instagram'].map(social => (
              <a
                key={social}
                href="#"
                style={{
                  color: 'white',
                  textDecoration: 'none',
                  opacity: 0.8,
                  transition: 'opacity 0.3s'
                }}
                onMouseOver={(e) => { e.target.style.opacity = '1'; }}
                onMouseOut={(e) => { e.target.style.opacity = '0.8'; }}
              >
                {social}
              </a>
            ))}
          </div>
          <p style={{ opacity: 0.6, fontSize: '0.9rem' }}>
            © 2024 Generated App. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}