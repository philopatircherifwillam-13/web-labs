const form = document.getElementById('course-form');
const courseList = document.getElementById('course-list');
const courseCount = document.getElementById('course-count');
const lastEndpoint = document.getElementById('last-endpoint');
const lastStatus = document.getElementById('last-status');
const jsonViewer = document.getElementById('json-viewer');
const filterPills = document.querySelectorAll('.pill');

let activeCategory = 'All';

function updateInspector(method, endpoint, status, data) {
  lastEndpoint.textContent = `${method} ${endpoint}`;
  const labels = {
    200: '200 OK',
    201: '201 Created',
    400: '400 Bad Request',
    404: '404 Not Found',
    500: '500 Error',
  };
  lastStatus.textContent = labels[status] || String(status);
  lastStatus.className = `status-pill ${status >= 200 && status < 300 ? '' : 'err'}`;
  jsonViewer.textContent = JSON.stringify(data, null, 2);
}

async function fetchCourses() {
  const query = activeCategory !== 'All' ? `?category=${encodeURIComponent(activeCategory)}` : '';
  const url = `/api/courses${query}`;
  const res = await fetch(url);
  const data = await res.json();
  updateInspector('GET', url, res.status, data);
  renderCourses(data);
}

function renderCourses(courses) {
  courseCount.textContent = courses.length;
  if (!courses.length) {
    courseList.innerHTML = '<div class="empty-state">No courses found in this category.</div>';
    return;
  }

  courseList.innerHTML = courses
    .map(
      (course) => `
      <article class="course-card" data-id="${course._id}">
        <div class="course-top">
          <h3 class="course-title">${course.title}</h3>
          <span class="course-price">$${Number(course.price).toFixed(2)}</span>
        </div>
        <div class="course-badges">
          <span class="cat-badge">${course.category}</span>
          <span class="meta-text">Instructor: <strong>${course.instructor}</strong></span>
          <span class="meta-text">· <strong>${course.enrolledStudents}</strong> enrolled</span>
        </div>
        <p class="course-desc">${course.description}</p>
        <div class="course-actions">
          <span class="id-tag">_id: ${course._id}</span>
          <div class="action-group">
            <button type="button" class="btn-sm enroll" data-action="enroll" data-id="${course._id}">
              +1 Enroll
            </button>
            <button type="button" class="btn-sm edit" data-action="discount" data-id="${course._id}" data-price="${course.price}">
              -$5 Price
            </button>
            <button type="button" class="btn-sm delete" data-action="delete" data-id="${course._id}">
              Delete
            </button>
          </div>
        </div>
      </article>
    `
    )
    .join('');
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const payload = {
    title: document.getElementById('title').value.trim(),
    instructor: document.getElementById('instructor').value.trim(),
    price: Number(document.getElementById('price').value),
    category: document.getElementById('category').value,
    description: document.getElementById('description').value.trim(),
  };

  const res = await fetch('/api/courses', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const created = await res.json();
  form.reset();
  await fetchCourses();
  updateInspector('POST', '/api/courses', res.status, created);
});

courseList.addEventListener('click', async (e) => {
  const btn = e.target.closest('button[data-action]');
  if (!btn) return;
  const { action, id, price } = btn.dataset;

  if (action === 'enroll') {
    const res = await fetch(`/api/courses/${id}/enroll`, { method: 'PATCH' });
    const data = await res.json();
    await fetchCourses();
    updateInspector('PATCH', `/api/courses/${id}/enroll`, res.status, data);
  } else if (action === 'discount') {
    const newPrice = Math.max(0, Number((Number(price) - 5).toFixed(2)));
    const res = await fetch(`/api/courses/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ price: newPrice }),
    });
    const data = await res.json();
    await fetchCourses();
    updateInspector('PUT', `/api/courses/${id}`, res.status, data);
  } else if (action === 'delete') {
    const res = await fetch(`/api/courses/${id}`, { method: 'DELETE' });
    const data = await res.json();
    await fetchCourses();
    updateInspector('DELETE', `/api/courses/${id}`, res.status, data);
  }
});

filterPills.forEach((pill) => {
  pill.addEventListener('click', () => {
    filterPills.forEach((p) => p.classList.remove('active'));
    pill.classList.add('active');
    activeCategory = pill.dataset.cat;
    fetchCourses();
  });
});

fetchCourses();
