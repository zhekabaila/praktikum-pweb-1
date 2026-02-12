document.addEventListener('DOMContentLoaded', () => {
  const { skills, portfolios, certificates } = window.portfolioData;

  renderSkills(skills);
  renderPortfolios(portfolios);
  renderCertificates(certificates);
});

function renderSkills(skills) {
  const container = document.getElementById('skills-container');
  if (!container) return;

  container.innerHTML = skills
    .map(
      (skill) => `
    <div class="skill-item">
      <span>${skill.name}</span>
    </div>
  `
    )
    .join('');
}

function renderPortfolios(portfolios) {
  const container = document.getElementById('portfolio-container');
  if (!container) return;

  container.innerHTML = portfolios
    .map(
      (item) => `
    <div class="portfolio-card">
      <div class="portfolio-img">
        <img src="${item.img}" alt="${item.title}" onerror="this.src='./public/images/tech_logos.svg'; this.style.opacity='0.5'">
      </div>
      <div class="portfolio-content">
        <h3>${item.title}</h3>
        <p>${item.description}</p>
        <div class="portfolio-tech">
          ${item.technology
            .map((tech) => `<span class="tech-badge">${tech}</span>`)
            .join('')}
        </div>
        <div class="portfolio-links">
          ${
            item.demo
              ? `<a href="${item.demo}" target="_blank" class="btn btn-primary">Demo</a>`
              : ''
          }
          ${
            item.code
              ? `<a href="${item.code}" target="_blank" class="btn btn-outline">Code</a>`
              : ''
          }
        </div>
      </div>
    </div>
  `
    )
    .join('');
}

function renderCertificates(certificates) {
  const container = document.getElementById('certificates-container');
  if (!container) return;

  container.innerHTML = certificates
    .map(
      (cert) => `
    <div class="certificate-card">
      <div class="certificate-img">
        <img src="${cert.img}" alt="${cert.title}" onerror="this.src='./public/images/tech_logos.svg'; this.style.opacity='0.5'">
      </div>
      <div class="certificate-content">
        <h3>${cert.title}</h3>
        <a href="${cert.link}" target="_blank" class="btn btn-link">Lihat Sertifikat</a>
      </div>
    </div>
  `
    )
    .join('');
}

function showMessage() {
  alert("Terima kasih telah mengunjungi portofolio saya!");
}