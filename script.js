// جميع الكروت
const cards = document.querySelectorAll(".card");

// ظهور الكروت عند تحميل الصفحة
window.addEventListener("load", () => {

    cards.forEach((card, index) => {

        card.style.opacity = "0";
        card.style.transform = "translateY(60px)";

        setTimeout(() => {
            card.style.transition = "0.8s ease";
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }, index * 150);

    });

});

// حركة ثلاثية الأبعاد مع الماوس
cards.forEach(card => {

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const rotateY = (x - rect.width / 2) / 12;
        const rotateX = -(y - rect.height / 2) / 12;

        card.style.transform =
            `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "rotateX(0deg) rotateY(0deg)";

    });

});

// تأثير لمعان
cards.forEach(card => {

    card.addEventListener("mousemove", e => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.background =
        `radial-gradient(circle at ${x}px ${y}px,
        rgba(0,255,255,.18),
        transparent 60%)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.background = "transparent";

    });

});

// عنوان الصفحة يتغير عند الرجوع للتبويب
const oldTitle = document.title;

document.addEventListener("visibilitychange", () => {

    if(document.hidden){

        document.title = "⚽ Come Back!";

    }else{

        document.title = oldTitle;

    }

});