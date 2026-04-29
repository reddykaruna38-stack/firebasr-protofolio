import { db } from './firebase.js';
import { ref, onValue } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const portfolioRef = ref(db, 'portfolioData');

onValue(portfolioRef, (snapshot) => {
  const data = snapshot.val();
  if (!data) return;

  // Profile
  if (data.profile) {
    document.getElementById('nav-name').textContent = data.profile.name || 'Portfolio';
    document.getElementById('profile-img').src = data.profile.imageUrl || 'https://via.placeholder.com/200';
    document.getElementById('profile-name').textContent = data.profile.name || 'Your Name';
    document.getElementById('profile-title').textContent = data.profile.title || 'Your Role';
    document.getElementById('profile-bio').textContent = data.profile.bio || 'Short bio...';
    document.getElementById('footer-name').textContent = data.profile.name || 'Your Name';
    
    const resumeBtn = document.getElementById('resume-btn');
    if (data.profile.resumeUrl) {
      resumeBtn.href = data.profile.resumeUrl;
      resumeBtn.style.display = 'inline-block';
    } else {
      resumeBtn.style.display = 'none';
    }
  }

  // About
  if (data.about) {
    document.getElementById('about-desc').textContent = data.about.description || 'Loading...';
  }

  // Skills
  const skillsContainer = document.getElementById('skills-container');
  skillsContainer.innerHTML = '';
  if (data.skills) {
    Object.entries(data.skills).forEach(([id, skill]) => {
      skillsContainer.innerHTML += `
        <div class="skill-badge">
          <h4>${skill.name}</h4>
          <div class="skill-level">
            <div class="skill-level-fill" style="width: ${skill.level}%"></div>
          </div>
          <small>${skill.level}%</small>
        </div>
      `;
    });
  }

  // Projects
  const projectsContainer = document.getElementById('projects-container');
  projectsContainer.innerHTML = '';
  if (data.projects) {
    Object.entries(data.projects).forEach(([id, project]) => {
      projectsContainer.innerHTML += `
        <div class="card">
          <img src="${project.imageUrl}" alt="${project.title}">
          <div class="card-content">
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <p><strong>Tech:</strong> ${project.techStack}</p>
            <div class="card-links">
              ${project.githubLink ? `<a href="${project.githubLink}" target="_blank">GitHub</a>` : ''}
              ${project.liveLink ? `<a href="${project.liveLink}" target="_blank">Live Demo</a>` : ''}
            </div>
          </div>
        </div>
      `;
    });
  }

  // Certificates
  const certsContainer = document.getElementById('certificates-container');
  certsContainer.innerHTML = '';
  if (data.certificates) {
    Object.entries(data.certificates).forEach(([id, cert]) => {
      certsContainer.innerHTML += `
        <div class="card">
          <div class="card-content">
            <h3>${cert.title}</h3>
            <p><strong>${cert.organization}</strong></p>
            <p>${new Date(cert.date).toLocaleDateString()}</p>
            ${cert.certificateLink ? `<a href="${cert.certificateLink}" target="_blank">View Certificate</a>` : ''}
          </div>
        </div>
      `;
    });
  }

  // Education
  const eduContainer = document.getElementById('education-container');
  eduContainer.innerHTML = '';
  if (data.education) {
    Object.entries(data.education).forEach(([id, edu]) => {
      eduContainer.innerHTML += `
        <div class="timeline-item">
          <h3>${edu.degree}</h3>
          <h4>${edu.college}</h4>
          <p><strong>${edu.year}</strong></p>
          <p>${edu.description || ''}</p>
        </div>
      `;
    });
  }

  // Contact
  if (data.contact) {
    document.getElementById('contact-email').textContent = data.contact.email || '-';
    document.getElementById('contact-phone').textContent = data.contact.phone || '-';
    document.getElementById('contact-location').textContent = data.contact.location || '-';
  }

  // Social Links
  const socialContainer = document.getElementById('social-links');
  socialContainer.innerHTML = '';
  if (data.socialLinks) {
    if (data.socialLinks.github) socialContainer.innerHTML += `<a href="${data.socialLinks.github}" target="_blank">GitHub</a>`;
    if (data.socialLinks.linkedin) socialContainer.innerHTML += `<a href="${data.socialLinks.linkedin}" target="_blank">LinkedIn</a>`;
    if (data.socialLinks.instagram) socialContainer.innerHTML += `<a href="${data.socialLinks.instagram}" target="_blank">Instagram</a>`;
  }
});

document.getElementById('footer-year').textContent = new Date().getFullYear();