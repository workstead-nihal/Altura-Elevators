import './style.css'
import { initializeApp } from './js/app.js'

document.querySelector('#app').innerHTML = `
  <div id="loading" class="loading-screen">
    <div class="loading-spinner"></div>
  </div>
  <div id="main-content" style="display: none;">
    <!-- Navigation -->
    <nav class="navbar">
      <div class="nav-container">
        <div class="nav-brand">
          <img src="https://images.pexels.com/photos/1267338/pexels-photo-1267338.jpeg?auto=compress&cs=tinysrgb&w=50&h=50&fit=crop" alt="Altura Elevators" class="nav-logo">
          <span class="nav-title">Altura Elevators</span>
        </div>
        <div class="nav-menu" id="nav-menu">
          <a href="#home" class="nav-link active">Home</a>
          <a href="#services" class="nav-link">Services</a>
          <a href="#about" class="nav-link">About</a>
          <a href="#contact" class="nav-link">Contact</a>
          <a href="#quote" class="nav-link quote-btn">Get Quote</a>
        </div>
        <div class="nav-toggle" id="nav-toggle">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>

    <!-- Home Section -->
    <section id="home" class="hero">
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <div class="container">
          <div class="hero-text">
            <h1 class="hero-title">Elevating Standards in Maintenance</h1>
            <p class="hero-subtitle">Reliable Elevator Services & Quality Parts Across Odisha</p>
            <div class="hero-cta">
              <button class="btn btn-primary" onclick="scrollToSection('quote')">Book AMC</button>
              <a href="tel:+917978573015" class="btn btn-emergency">Call for Emergency</a>
              <button class="btn btn-secondary" onclick="scrollToSection('quote')">Get a Quote</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Intro Section -->
    <section class="intro">
      <div class="container">
        <div class="intro-content">
          <h2>Your Trusted Elevator Service Partner</h2>
          <p>At Altura Elevators, we specialize in keeping your elevators safe, smooth, and reliable. From annual maintenance contracts to emergency repairs and high-quality elevator parts, we provide complete solutions tailored to your needs. Whether it's a residential society, commercial complex, or industrial unit — we ensure your elevators perform at their best, always.</p>
          <div class="intro-stats">
            <div class="stat">
              <div class="stat-number">24/7</div>
              <div class="stat-label">Emergency Support</div>
            </div>
            <div class="stat">
              <div class="stat-number">100+</div>
              <div class="stat-label">Happy Clients</div>
            </div>
            <div class="stat">
              <div class="stat-number">5+</div>
              <div class="stat-label">Years Experience</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Services Section -->
    <section id="services" class="services">
      <div class="container">
        <div class="section-header">
          <h2>Our Services</h2>
          <p>Comprehensive elevator solutions for all your needs</p>
        </div>
        <div class="services-grid">
          <div class="service-card">
            <div class="service-icon">
              <img src="https://images.pexels.com/photos/1267338/pexels-photo-1267338.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop" alt="AMC Services">
            </div>
            <h3>Annual Maintenance Contracts (AMC)</h3>
            <p>Ensure uninterrupted performance with our cost-effective AMC plans. Regular inspections, preventive maintenance, and quick fault fixes keep your elevators safe and efficient all year round.</p>
            <ul class="service-features">
              <li>Regular preventive maintenance</li>
              <li>Priority emergency response</li>
              <li>Cost-effective annual plans</li>
              <li>Safety compliance checks</li>
            </ul>
          </div>
          <div class="service-card">
            <div class="service-icon">
              <img src="https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop" alt="Repairs">
            </div>
            <h3>Elevator Repairs & Modernization</h3>
            <p>From minor faults to complete overhauls, our expert technicians restore and upgrade your elevator systems to meet modern safety and performance standards.</p>
            <ul class="service-features">
              <li>Expert fault diagnosis</li>
              <li>Modern upgrade solutions</li>
              <li>Quality replacement parts</li>
              <li>Performance optimization</li>
            </ul>
          </div>
          <div class="service-card">
            <div class="service-icon">
              <img src="https://images.pexels.com/photos/1267338/pexels-photo-1267338.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop" alt="Emergency">
            </div>
            <h3>Emergency Breakdown Services</h3>
            <p>24/7 rapid response to get your elevators back in service with minimal downtime. Our emergency team is always ready to help.</p>
            <ul class="service-features">
              <li>24/7 availability</li>
              <li>Rapid response time</li>
              <li>Minimal downtime</li>
              <li>Emergency contact support</li>
            </ul>
          </div>
          <div class="service-card">
            <div class="service-icon">
              <img src="https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop" alt="Parts">
            </div>
            <h3>Elevator Parts Sales</h3>
            <p>Genuine, high-quality elevator components including control panels, motors, ropes, door systems, and more — ensuring durability and compatibility.</p>
            <ul class="service-features">
              <li>Genuine OEM parts</li>
              <li>Quality assurance</li>
              <li>Competitive pricing</li>
              <li>Fast delivery</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- About Section -->
    <section id="about" class="about">
      <div class="container">
        <div class="about-content">
          <div class="about-text">
            <h2>About Altura Elevators</h2>
            <p>Founded in Odisha, Altura Elevators is committed to delivering safe, reliable, and efficient elevator solutions. Our team brings expertise, timely service, and top-quality products to ensure customer satisfaction.</p>
            <p>With a customer-first approach, we believe in building long-term relationships based on trust and performance. Our experienced technicians are trained to handle all types of elevator systems, ensuring your vertical transportation needs are met with the highest standards of safety and reliability.</p>
            <div class="about-values">
              <div class="value">
                <h4>Safety First</h4>
                <p>Every service prioritizes passenger safety and compliance with industry standards.</p>
              </div>
              <div class="value">
                <h4>Reliability</h4>
                <p>Consistent, dependable service you can count on, 24/7.</p>
              </div>
              <div class="value">
                <h4>Trust</h4>
                <p>Building long-term relationships through transparent, honest service.</p>
              </div>
            </div>
          </div>
          <div class="about-image">
            <img src="https://images.pexels.com/photos/1267338/pexels-photo-1267338.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop" alt="Elevator Maintenance">
          </div>
        </div>
      </div>
    </section>

    <!-- Contact Section -->
    <section id="contact" class="contact">
      <div class="container">
        <div class="section-header">
          <h2>Contact Us</h2>
          <p>Get in touch for all your elevator service needs</p>
        </div>
        <div class="contact-content">
          <div class="contact-info">
            <div class="contact-item">
              <div class="contact-icon">📞</div>
              <div class="contact-details">
                <h4>Phone</h4>
                <a href="tel:+917978573015">+91-79785 73015</a>
              </div>
            </div>
            <div class="contact-item">
              <div class="contact-icon">📧</div>
              <div class="contact-details">
                <h4>Email</h4>
                <a href="mailto:alturaelevator@gmail.com">alturaelevator@gmail.com</a>
              </div>
            </div>
            <div class="contact-item">
              <div class="contact-icon">📍</div>
              <div class="contact-details">
                <h4>Address</h4>
                <p>Bhubaneswar, Odisha, India</p>
              </div>
            </div>
            <div class="contact-item">
              <div class="contact-icon">💬</div>
              <div class="contact-details">
                <h4>WhatsApp</h4>
                <a href="https://wa.me/917978573015" target="_blank">Chat with us</a>
              </div>
            </div>
          </div>
          <div class="contact-form">
            <h3>Service Request Form</h3>
            <form id="contact-form">
              <div class="form-group">
                <input type="text" id="name" name="name" placeholder="Your Name" required>
              </div>
              <div class="form-group">
                <input type="tel" id="contact" name="contact" placeholder="Contact Number" required>
              </div>
              <div class="form-group">
                <input type="text" id="location" name="location" placeholder="Location" required>
              </div>
              <div class="form-group">
                <select id="service" name="service" required>
                  <option value="">Select Service Needed</option>
                  <option value="AMC">Annual Maintenance Contract</option>
                  <option value="Repair">Elevator Repair</option>
                  <option value="Emergency">Emergency Service</option>
                  <option value="Parts">Elevator Parts</option>
                  <option value="Modernization">Elevator Modernization</option>
                </select>
              </div>
              <div class="form-group">
                <textarea id="message" name="message" placeholder="Additional Details" rows="4"></textarea>
              </div>
              <button type="submit" class="btn btn-primary">Send Request</button>
            </form>
          </div>
        </div>
      </div>
    </section>

    <!-- Quote Section -->
    <section id="quote" class="quote">
      <div class="container">
        <div class="quote-content">
          <h2>Get a Quick Quote for AMC, Repairs, or Parts</h2>
          <p>Fill out the form below and our team will contact you within 24 hours.</p>
          <form id="quote-form" class="quote-form">
            <div class="form-row">
              <div class="form-group">
                <input type="text" id="quote-name" name="name" placeholder="Your Name" required>
              </div>
              <div class="form-group">
                <input type="tel" id="quote-contact" name="contact" placeholder="Contact Number" required>
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <input type="text" id="quote-location" name="location" placeholder="Location" required>
              </div>
              <div class="form-group">
                <select id="quote-service" name="service" required>
                  <option value="">Service Type</option>
                  <option value="AMC">Annual Maintenance Contract</option>
                  <option value="Repair">Elevator Repair</option>
                  <option value="Emergency">Emergency Service</option>
                  <option value="Parts">Elevator Parts</option>
                  <option value="Modernization">Elevator Modernization</option>
                </select>
              </div>
            </div>
            <div class="form-group">
              <textarea id="quote-details" name="details" placeholder="Project Details" rows="4"></textarea>
            </div>
            <button type="submit" class="btn btn-primary">Get Quote</button>
          </form>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
      <div class="container">
        <div class="footer-content">
          <div class="footer-section">
            <div class="footer-brand">
              <img src="https://images.pexels.com/photos/1267338/pexels-photo-1267338.jpeg?auto=compress&cs=tinysrgb&w=50&h=50&fit=crop" alt="Altura Elevators">
              <span>Altura Elevators</span>
            </div>
            <p>Elevating Standards in Maintenance</p>
          </div>
          <div class="footer-section">
            <h4>Services</h4>
            <ul>
              <li><a href="#services">AMC Contracts</a></li>
              <li><a href="#services">Elevator Repairs</a></li>
              <li><a href="#services">Emergency Service</a></li>
              <li><a href="#services">Parts Sales</a></li>
            </ul>
          </div>
          <div class="footer-section">
            <h4>Contact</h4>
            <ul>
              <li><a href="tel:+917978573015">+91-79785 73015</a></li>
              <li><a href="mailto:alturaelevator@gmail.com">alturaelevator@gmail.com</a></li>
              <li>Bhubaneswar, Odisha</li>
            </ul>
          </div>
          <div class="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#contact">Contact</a></li>
              <li><a href="#quote">Get Quote</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; 2025 Altura Elevators | Your Safety, Our Priority</p>
        </div>
      </div>
    </footer>

    <!-- WhatsApp Float Button -->
    <a href="https://wa.me/917978573015" class="whatsapp-float" target="_blank">
      <span class="whatsapp-icon">💬</span>
    </a>
  </div>
`

// Initialize the app
initializeApp()