import { db, auth } from './firebase.js';
import { ref, set, push, onValue } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { logout } from './auth.js';

const showAlert = (msg, type = 'success') => {
  const alert = document.getElementById('alert');
  if (!alert) return;
  alert.textContent = msg;
  alert.className = `alert ${type}`;
  setTimeout(() => {
    alert.className = 'alert';
    alert.textContent = '';
  }, 3000);
};

const validateURL = (url) => {
  if (!url) return true;
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const getValue = (id) => {
  const element = document.getElementById(id);
  return element ? element.value.trim() : '';
};

const setValue = (id, value) => {
  const element = document.getElementById(id);
  if (element) element.value = value;
};

const saveData = async (path, payload, message) => {
  try {
    await set(ref(db, path), payload);
    showAlert(message, 'success');
  } catch (error) {
    console.error(error);
    showAlert('Unable to save data. See console for details.', 'error');
  }
};

const addEntry = async (path, payload, message) => {
  try {
    await push(ref(db, path), payload);
    showAlert(message, 'success');
  } catch (error) {
    console.error(error);
    showAlert('Unable to add entry. See console for details.', 'error');
  }
};

const loadAllData = () => {
  const dataRef = ref(db, 'portfolioData');
  onValue(dataRef, (snapshot) => {
    const data = snapshot.val() || {};

    if (data.profile) {
      setValue('profile-name', data.profile.name || '');
      setValue('profile-title', data.profile.title || '');
      setValue('profile-bio', data.profile.bio || '');
      setValue('profile-imageUrl', data.profile.imageUrl || '');
      setValue('profile-resumeUrl', data.profile.resumeUrl || '');
    }

    if (data.about) {
      setValue('about-description', data.about.description || '');
    }

    renderList('skills-list', data.skills, 'skill');
    renderList('projects-list', data.projects, 'project');
    renderList('certificates-list', data.certificates, 'certificate');
    renderList('education-list', data.education, 'education');

    if (data.contact) {
      setValue('contact-email', data.contact.email || '');
      setValue('contact-phone', data.contact.phone || '');
      setValue('contact-location', data.contact.location || '');
    }

    if (data.socialLinks) {
      setValue('social-github', data.socialLinks.github || '');
      setValue('social-linkedin', data.socialLinks.linkedin || '');
      setValue('social-instagram', data.socialLinks.instagram || '');
    }
  });
};

const renderList = (containerId, data, type) => {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = '';
  if (!data) return;

  Object.entries(data).forEach(([id, item]) => {
    let content = '';

    if (type === 'skill') {
      content = `<strong>${item.name}</strong> - ${item.level}%`;
    }

    if (type === 'project') {
      content = `
        <h4>${item.title}</h4>
        <p>${item.description || ''}</p>
        <p><strong>Tech:</strong> ${item.techStack || ''}</p>
        <p>${item.githubLink ? `<a href="${item.githubLink}" target="_blank">GitHub</a>` : ''}
           ${item.liveLink ? `<a href="${item.liveLink}" target="_blank">Live Demo</a>` : ''}</p>`;
    }

    if (type === 'certificate') {
      content = `
        <h4>${item.title}</h4>
        <p>${item.organization || ''}</p>
        <p>${item.date ? new Date(item.date).toLocaleDateString() : ''}</p>
        ${item.certificateLink ? `<a href="${item.certificateLink}" target="_blank">View Certificate</a>` : ''}`;
    }

    if (type === 'education') {
      content = `
        <h4>${item.degree}</h4>
        <p>${item.college || ''}</p>
        <p>${item.year || ''}</p>
        <p>${item.description || ''}</p>`;
    }

    container.innerHTML += `
      <div class="list-item">
        ${content}
      </div>
    `;
  });
};

const initFormListeners = () => {
  const profileForm = document.getElementById('profile-form');
  profileForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = getValue('profile-name');
    const title = getValue('profile-title');
    const bio = getValue('profile-bio');
    const imageUrl = getValue('profile-imageUrl');
    const resumeUrl = getValue('profile-resumeUrl');

    if (!name || !title || !bio || !imageUrl) {
      showAlert('Please fill in all required profile fields.', 'error');
      return;
    }

    if (!validateURL(imageUrl) || (resumeUrl && !validateURL(resumeUrl))) {
      showAlert('Please enter valid URLs.', 'error');
      return;
    }

    saveData('portfolioData/profile', { name, title, bio, imageUrl, resumeUrl }, 'Profile saved successfully.');
  });

  const aboutForm = document.getElementById('about-form');
  aboutForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const description = getValue('about-description');
    if (!description) {
      showAlert('Please enter an about description.', 'error');
      return;
    }
    saveData('portfolioData/about', { description }, 'About section saved successfully.');
  });

  const skillForm = document.getElementById('skill-form');
  skillForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = getValue('skill-name');
    const level = Number(getValue('skill-level'));

    if (!name || !level || level < 1 || level > 100) {
      showAlert('Please enter a valid skill and level between 1 and 100.', 'error');
      return;
    }

    addEntry('portfolioData/skills', { name, level }, 'Skill added successfully.');
    skillForm.reset();
  });

  const projectForm = document.getElementById('project-form');
  projectForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const title = getValue('project-title');
    const techStack = getValue('project-techStack');
    const description = getValue('project-description');
    const githubLink = getValue('project-githubLink');
    const liveLink = getValue('project-liveLink');
    const imageUrl = getValue('project-imageUrl');

    if (!title || !techStack || !description || !imageUrl) {
      showAlert('Please fill in all required project fields.', 'error');
      return;
    }

    if (!validateURL(imageUrl) || (githubLink && !validateURL(githubLink)) || (liveLink && !validateURL(liveLink))) {
      showAlert('Please enter valid URLs for the project links.', 'error');
      return;
    }

    addEntry('portfolioData/projects', { title, techStack, description, githubLink, liveLink, imageUrl }, 'Project added successfully.');
    projectForm.reset();
  });

  const certificateForm = document.getElementById('certificate-form');
  certificateForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const title = getValue('cert-title');
    const organization = getValue('cert-organization');
    const date = getValue('cert-date');
    const certificateLink = getValue('cert-link');

    if (!title || !organization || !date) {
      showAlert('Please fill in all required certificate fields.', 'error');
      return;
    }

    if (certificateLink && !validateURL(certificateLink)) {
      showAlert('Please enter a valid certificate link.', 'error');
      return;
    }

    addEntry('portfolioData/certificates', { title, organization, date, certificateLink }, 'Certificate added successfully.');
    certificateForm.reset();
  });

  const educationForm = document.getElementById('education-form');
  educationForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const degree = getValue('edu-degree');
    const college = getValue('edu-college');
    const year = getValue('edu-year');
    const description = getValue('edu-description');

    if (!degree || !college || !year) {
      showAlert('Please fill in all required education fields.', 'error');
      return;
    }

    addEntry('portfolioData/education', { degree, college, year, description }, 'Education entry added successfully.');
    educationForm.reset();
  });

  const contactForm = document.getElementById('contact-form');
  contactForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = getValue('contact-email');
    const phone = getValue('contact-phone');
    const location = getValue('contact-location');
    const github = getValue('social-github');
    const linkedin = getValue('social-linkedin');
    const instagram = getValue('social-instagram');

    if (!email || !phone || !location) {
      showAlert('Please fill in all required contact fields.', 'error');
      return;
    }

    if (!validateEmail(email)) {
      showAlert('Please enter a valid email address.', 'error');
      return;
    }

    if ((github && !validateURL(github)) || (linkedin && !validateURL(linkedin)) || (instagram && !validateURL(instagram))) {
      showAlert('Please enter valid social URLs.', 'error');
      return;
    }

    saveData('portfolioData/contact', { email, phone, location }, 'Contact info saved successfully.');
    saveData('portfolioData/socialLinks', { github, linkedin, instagram }, 'Social links saved successfully.');
  });
};

const initNavigation = () => {
  document.querySelectorAll('.nav-item').forEach((item) => {
    item.addEventListener('click', (event) => {
      event.preventDefault();
      document.querySelectorAll('.nav-item').forEach((nav) => nav.classList.remove('active'));
      document.querySelectorAll('.admin-section').forEach((section) => section.classList.remove('active'));
      item.classList.add('active');
      const target = item.getAttribute('href');
      const section = document.querySelector(target);
      if (section) section.classList.add('active');
    });
  });
};

const init = () => {
  const logoutButton = document.getElementById('logout-btn');
  logoutButton?.addEventListener('click', logout);
  initNavigation();
  initFormListeners();
};

onAuthStateChanged(auth, (user) => {
  if (!user) {
    window.location.href = 'login.html';
  } else {
    loadAllData();
    init();
  }
});
