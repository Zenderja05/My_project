const form = document.querySelector('form');
const password = document.querySelector('input[name="password"]');
const msg = document.getElementById('msg');

form.addEventListener('submit', function(e) {
    e.preventDefault();

    if (password.value === '0205') {
        msg.textContent = 'น่ารักจังเลยคุณภคพรจำวันครบรอบได้ด้วย 🎉';
        msg.style.color = 'green';

        setTimeout(() => {
            window.location.href = '../gift/gift.html';
        }, 2000); // รอ 2 วิ แล้วเด้งไปเลย

    } else {
        msg.textContent = 'ทำไมคุณภคพรจำวันครบรอบไม่ได้อ่าาาา';
        msg.style.color = 'red';
    }
});