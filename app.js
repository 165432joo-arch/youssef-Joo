
let statusBadge = document.getElementById('status-badge');
let statusBtn = document.getElementById('status-btn');
let gobTitle = document.getElementById('gob-title');
let themeBtn = document.getElementById('theme-btn');

statusBtn.addEventListener('click', changeStatus);

function changeStatus() {
  if (statusBadge.textContent === 'متاح للعمل') {
    statusBadge.textContent = 'مشغول حاليا';
    statusBtn.textContent = 'تحويل الحالة إلى متاح';
    statusBadge.classList.add('busy');
    gobTitle.classList.add('busy');
  } else {
    statusBadge.textContent = 'متاح للعمل';
    statusBtn.textContent = 'تحويل الحالة إلى مشغول';
    statusBadge.classList.remove('busy');
    gobTitle.classList.remove('busy');
  }
}

themeBtn.addEventListener('click', function() {
  if (themeBtn.textContent === 'وضع الليلي') {
    document.body.classList.add('dark');
    themeBtn.textContent = 'وضع النهاري';
  } else {
    document.body.classList.remove('dark');
    themeBtn.textContent = 'وضع الليلي';
  }
});
