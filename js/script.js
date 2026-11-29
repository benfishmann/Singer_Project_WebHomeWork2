const currentYear = new Date().getFullYear();

function calculateAge(birthYear) {
  return currentYear - birthYear;
}

//יצירת כרטיס זמר בודד
function createSingerCard(singer) {
  const article = document.createElement('article');

  // כותרת עם שם הזמר
  const title = document.createElement('h2');
  title.textContent = singer.name;

  // שורת פרטים: מגדר, שנת לידה וגיל
  const meta = document.createElement('div');
  const genderText = singer.gender === 'female' ? 'זמרת' : 'זמר';
  const age = calculateAge(singer.year);
  meta.textContent = `${genderText} | שנת לידה: ${singer.year} | גיל: ${age}`;
  meta.style.marginBottom = '10px';
  meta.style.fontWeight = 'bold';

  // שם הזמר ותמונה בגודל 200על200
  const img = document.createElement('img');
  img.src = singer.pic;
  img.alt = singer.name;
  img.width = 200;
  img.height = 200;

  //פסקת תיאור הזמר בכרטיסיה
  const desc = document.createElement('p');
  desc.textContent = singer.descripsion || singer.description;

  article.appendChild(title);
  article.appendChild(meta);
  article.appendChild(img);
  article.appendChild(desc);

  return article;
}

//הצגת הכרטיסים על המסך
function renderSingers(singersList, labelText = 'כל הזמרים והזמרות') {
  const container = document.getElementById('singers-container');
  const countEl = document.getElementById('results-count');

  // ניקוי תוכן קיים
  container.innerHTML = '';

  // עדכון שורת המונה
  countEl.textContent = `${labelText} (${singersList.length})`;

  // מעבר על המערך ויצירת כרטיסיות
  singersList.forEach(singer => {
    const card = createSingerCard(singer);
    container.appendChild(card);
  });
}

// עיצוב כפתור פעיל
function setActiveButton(activeBtnId) {
  document.querySelectorAll('.filters button').forEach(btn => {
    btn.classList.remove('active');
  });
  document.getElementById(activeBtnId).classList.add('active');
}

//הפעלת 6 כפתורי הסינון
document.getElementById('btn-all').addEventListener('click', () => {
  setActiveButton('btn-all');
  renderSingers(singers, 'כל הזמרים והזמרות');
});

document.getElementById('btn-females').addEventListener('click', () => {
  setActiveButton('btn-females');
  const filtered = singers.filter(s => s.gender === 'female');
  renderSingers(filtered, 'זמרות');
});

document.getElementById('btn-males').addEventListener('click', () => {
  setActiveButton('btn-males');
  const filtered = singers.filter(s => s.gender === 'male');
  renderSingers(filtered, 'זמרים');
});

document.getElementById('btn-under-30').addEventListener('click', () => {
  setActiveButton('btn-under-30');
  const filtered = singers.filter(s => calculateAge(s.year) < 30);
  renderSingers(filtered, 'מתחת לגיל 30');
});

document.getElementById('btn-males-over-30').addEventListener('click', () => {
  setActiveButton('btn-males-over-30');
  const filtered = singers.filter(s => s.gender === 'male' && calculateAge(s.year) > 30);
  renderSingers(filtered, 'זמרים מעל גיל 30');
});

document.getElementById('btn-females-over-28').addEventListener('click', () => {
  setActiveButton('btn-females-over-28');
  const filtered = singers.filter(s => s.gender === 'female' && calculateAge(s.year) > 28);
  renderSingers(filtered, 'זמרות מעל גיל 28');
});

// טעינה ראשונית עם פתיחת הדף
renderSingers(singers, 'כל הזמרים והזמרות');