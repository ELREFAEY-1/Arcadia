// تشغيل مكتبة AOS للحركات
AOS.init({
    duration: 1000,
    once: true,
});

// =================================================
// 1. منطق القائمة الجوالة (Mobile Menu)
// =================================================
const mobileMenu = document.getElementById('mobile-menu');
const openMenuBtn = document.getElementById('open-menu');
const closeMenuBtn = document.getElementById('close-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');

function toggleMobileMenu() {
    mobileMenu.classList.toggle('active');
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : 'auto';
}

// فتح القائمة
openMenuBtn.addEventListener('click', toggleMobileMenu);

// إغلاق القائمة باستخدام زر الإغلاق
closeMenuBtn.addEventListener('click', toggleMobileMenu);

// إغلاق القائمة عند النقر على رابط (للانتقال لفقرة معينة)
mobileLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        // إذا كان الرابط هوائي (Anchor Link)، نغلق القائمة
        if (link.getAttribute('href').startsWith('#')) {
            setTimeout(toggleMobileMenu, 200); 
        }
    });
});

// =================================================
// 2. المؤشر المخصص (Custom Cursor) لسطح المكتب
// =================================================
const cursorDot = document.querySelector(".cursor-dot");
const cursorOutline = document.querySelector(".cursor-outline");
const hoverTargets = document.querySelectorAll(".hover-target");

if (cursorDot && cursorOutline) {
    window.addEventListener("mousemove", function (e) {
        const posX = e.clientX;
        const posY = e.clientY;

        // تتبع المؤشر للنقطة
        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        // تتبع المؤشر للمحيط (بتأخير بسيط)
        cursorOutline.style.left = `${posX}px`;
        cursorOutline.style.top = `${posY}px`;

        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: "forwards" });
    });

    // تفعيل حالة التحويم (Hovering) على العناصر المحددة
    hoverTargets.forEach(target => {
        target.addEventListener("mouseenter", () => {
            document.body.classList.add("hovering");
        });
        target.addEventListener("mouseleave", () => {
            document.body.classList.remove("hovering");
        });
    });
}