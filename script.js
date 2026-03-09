

const packageData = {
    'premium': {
        title: "الحزمة المميزة",
        features: ["مشي 4 مرات يومياً", "ممارسة 4 أنشطة", "ساحة عشب خاصة", "تحديثات صور يومية للمالك"]
    },
    'classic': {
        title: "الحزمة الكلاسيكية",
        features: ["مشي 3 مرات يومياً", "حظيرة لعب داخلية", "منطقة استرخاء", "جلسة حلاقة وتنظيف"]
    },
    'daily': {
        title: "الحزمة اليومية",
        features: ["مشي مرتين يومياً", "منطقة لعب خارجية", "مسار الرشاقة", "حفر في الرمل"]
    }
};

function showPackage(type) {
    const display = document.getElementById('pkg-display');
    const data = packageData[type];
    
    let html = `<h3>${data.title}</h3><ul>`;
    data.features.forEach(f => html += `<li>${f}</li>`);
    html += `</ul>`;
    
    display.innerHTML = html;
    display.style.animation = "fadeIn 0.5s";
}

function handleContact(event) {
event.preventDefault();

if(confirm("هل تريد إرسال الطلب؟")){
alert("تم إرسال طلبك بنجاح");
}
}
