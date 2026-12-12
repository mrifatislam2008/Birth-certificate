// script.js
window.onload = updateCertificate;

function updateCertificate() {
    // টেক্সট ফিল্ড ম্যাপিং
    const fields = {
        'officeName': 'disp-officeName',
        'upazilaDistrict': 'disp-upazilaDistrict',
        'regDate': 'disp-regDate',
        'regNumber': 'disp-regNumber',
        'issueDate': 'disp-issueDate',
        'dob': 'disp-dob',
        'dobWord': 'disp-dobWord',
        'sex': 'disp-sex',
        'nameBn': 'disp-nameBn',
        'nameEn': 'disp-nameEn',
        'motherBn': 'disp-motherBn',
        'motherEn': 'disp-motherEn',
        'fatherBn': 'disp-fatherBn',
        'fatherEn': 'disp-fatherEn',
        'birthPlace': 'disp-birthPlace',
        'birthPlaceEn': 'disp-birthPlaceEn',
        'address': 'disp-address',
        'addressEn': 'disp-addressEn'
    };

    // লুপ চালিয়ে ভ্যালু বসানো
    for (const [inputId, displayId] of Object.entries(fields)) {
        const inputVal = document.getElementById(inputId).value;
        const displayEl = document.getElementById(displayId);
        if (inputVal.trim() !== "") {
            displayEl.innerText = inputVal;
        } else {
            displayEl.innerText = "N/A";
        }
    }

    // বারকোড আপডেট লজিক
    const regNo = document.getElementById('regNumber').value.trim();
    const barcodeImg = document.getElementById('barcodeImg');
    
    if (regNo !== "") {
        barcodeImg.src = `https://barcode.tec-it.com/barcode.ashx?data=${regNo}&code=Code128&translate-esc=on`;
    } else {
        barcodeImg.src = `https://barcode.tec-it.com/barcode.ashx?data=BDRIS&code=Code128&translate-esc=on`;
    }

    // লাইভ ডাটা ডিসপ্লে (নিচের দিকে) আপডেট
    document.getElementById('live-name').innerText = document.getElementById('nameBn').value || document.getElementById('nameEn').value || "N/A";
    document.getElementById('live-father').innerText = document.getElementById('fatherBn').value || document.getElementById('fatherEn').value || "N/A";
    document.getElementById('live-mother').innerText = document.getElementById('motherBn').value || document.getElementById('motherEn').value || "N/A";
    document.getElementById('live-reg').innerText = regNo || "N/A";
}

// ডাউনলোড ফাংশন
function downloadCertificate() {
    const certElement = document.getElementById('certificate');
    const btn = document.querySelector('.btn');
    btn.innerText = "ডাউনলোড হচ্ছে...";
    btn.disabled = true;

    // স্ক্রিনশট নেওয়ার সময় যাতে লোগো ও লেখা ঠিকভাবে আসে
    html2canvas(certElement, {
        scale: 2, 
        useCORS: true,
        backgroundColor: "#ffffff",
        scrollX: 0,
        scrollY: 0
    }).then(canvas => {
        const link = document.createElement('a');
        link.download = `Birth_Certificate_${document.getElementById('regNumber').value || 'New'}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
        
        btn.innerText = "ডাউনলোড করুন (Download A4)";
        btn.disabled = false;
    }).catch(err => {
        console.error("Error downloading:", err);
        alert("ডাউনলোড করতে সমস্যা হয়েছে!");
        btn.innerText = "ডাউনলোড করুন (Download A4)";
        btn.disabled = false;
    });
}
