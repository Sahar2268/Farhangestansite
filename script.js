// اسلایدر خودکار
document.addEventListener('DOMContentLoaded', function() {
    const slider = document.querySelector('.slider');
    if (slider) {
        let scrollAmount = 0;
        const slideTimer = setInterval(() => {
            scrollAmount += 300;
            if (scrollAmount >= slider.scrollWidth - slider.clientWidth) {
                scrollAmount = 0;
            }
            slider.scrollTo({
                left: scrollAmount,
                behavior: 'smooth'
            });
        }, 3000);

        // توقف اسلایدر در هنگام hover
        slider.addEventListener('mouseenter', () => {
            clearInterval(slideTimer);
        });

        slider.addEventListener('mouseleave', () => {
            slideTimer = setInterval(() => {
                scrollAmount += 300;
                if (scrollAmount >= slider.scrollWidth - slider.clientWidth) {
                    scrollAmount = 0;
                }
                slider.scrollTo({
                    left: scrollAmount,
                    behavior: 'smooth'
                });
            }, 3000);
        });
    }
});

// تب‌های ورود کاربران
document.addEventListener('DOMContentLoaded', function() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const loginForms = document.querySelectorAll('.login-form');
    
    if (tabButtons.length > 0 && loginForms.length > 0) {
        tabButtons.forEach(button => {
            button.addEventListener('click', function() {
                // حذف کلاس active از همه
                tabButtons.forEach(btn => btn.classList.remove('active'));
                loginForms.forEach(form => form.classList.remove('active'));
                
                // اضافه کردن کلاس active به تب کلیک‌شده
                this.classList.add('active');
                
                // نمایش فرم مربوطه
                const tab = this.getAttribute('data-tab');
                const targetForm = document.getElementById(${tab}-form);
                if (targetForm) {
                    targetForm.classList.add('active');
                }
            });
        });
    }
});

// فرم‌های ورود
document.addEventListener('DOMContentLoaded', function() {
    // فرم اولیا
    const parentForm = document.getElementById('parent-form');
    if (parentForm) {
        parentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            window.location.href = 'pages/parent-dashboard.html';
        });
    }
    
    // فرم معلمان
    const teacherForm = document.getElementById('teacher-form');
    if (teacherForm) {
        teacherForm.addEventListener('submit', function(e) {
            e.preventDefault();
            window.location.href = 'pages/teacher-dashboard.html';
        });
    }
    
    // فرم مدیریت
    const adminForm = document.getElementById('admin-form');
    if (adminForm) {
        adminForm.addEventListener('submit', function(e) {
            e.preventDefault();
            window.location.href = 'pages/admin.html';
        });
    }
});

// فراموشی رمز عبور
document.addEventListener('DOMContentLoaded', function() {
    const forgotPassword = document.getElementById('forgot-password');
    if (forgotPassword) {
        forgotPassword.addEventListener('click', function(e) {
            e.preventDefault();
            alert('لینک بازیابی رمز عبور به ایمیل شما ارسال شد');
        });
    }
});

// فرم ثبت‌نام
document.addEventListener('DOMContentLoaded', function() {
    const registerForm = document.getElementById('registration-form');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('✅ درخواست ثبت‌نام شما با موفقیت ارسال شد!\nتا 24 ساعت آینده با شما تماس خواهیم گرفت.');
            this.reset();
        });
    }
});
// نظرسنجی
document.addEventListener('DOMContentLoaded', function() {
    const pollForm = document.querySelector('.poll-form');
    if (pollForm) {
        pollForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('نظر شما با موفقیت ثبت شد! متشکریم');
            this.reset();
        });
    }
    
    const pollResultsBtn = document.querySelector('.poll-results-btn');
    if (pollResultsBtn) {
        pollResultsBtn.addEventListener('click', function() {
            alert('📊 نتایج نظرسنجی:\nنقاشی و هنر: 35%\nآزمایش‌های علمی: 25%\nورزش و بازی: 20%\nموسیقی و خواندن: 20%');
        });
    }
});