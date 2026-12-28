// ==========================================
// 1. VARIABLES : ตัวแปรหลัก
// ==========================================

// เก็บหน้าปัจจุบัน
let currentPage = 1;

// เก็บตัวจับเวลาพิมพ์ข้อความ
let typingTimer = null;

// ตรวจสอบว่าเริ่มพิมพ์แล้วหรือยัง
let typingStarted = false;

// ป้องกันการเปลี่ยนหน้าซ้ำระหว่างแอนิเมชัน
let changingPage = false;


// ==========================================
// 2. LETTER MESSAGE : ข้อความจดหมาย
// ==========================================

const letterMessage = `พี่อาร์ย

ผมไม่รู้ว่าจะซื้ออารายให้พี่
เคยไปโมชิกับพี่นานมาแล้วแต่ไม่ได้สังเกตุว่าพี่ชอบอะไรเป็นพิเศษ

ตอนแรกผมว่าจะซื้อตุ๊กตาให้ 
ผมตามหาตุ๊กตาแพนกวินแล้วแต่มันไม่มีสีขาวเยย
เลยเปลี่ยนเป็นตัวอะไรไม่รู้ใส่หมวกน่ารักดีน่าจะเข้ากับพี่ผมเยยซื้อมาให้แทนนะ

ขอโทษที่ของขวัญอาจจะไม่เหมือนที่ขาดหวังนะ
ถ้าไม่ชอบหรือมีอยู่แล้วก็ขอโทษนะครับ😿

😺⭐😴`;


// ==========================================
// 3. LOADER : หน้าจอโหลด
// ==========================================

window.addEventListener("load", function () {

    const loader = document.getElementById("loader");

    // รอ 1.5 วินาทีก่อนซ่อนหน้าจอโหลด
    setTimeout(function () {

        if (loader) {

            // เพิ่ม class hide เพื่อใช้แอนิเมชันจาก CSS
            loader.classList.add("hide");

        }

    }, 1500);

});


// ==========================================
// 4. SHOW PAGE : ระบบเปลี่ยนหน้า
// ==========================================

function showPage(pageNumber) {

    // ตรวจสอบหมายเลขหน้า
    if (
        !Number.isInteger(pageNumber) ||
        pageNumber < 1 ||
        pageNumber > 3
    ) {

        console.error("หมายเลขหน้าไม่ถูกต้อง:", pageNumber);

        return;

    }


    // ค้นหาหน้าเป้าหมาย
    const selectedPage = document.getElementById(
        "page" + pageNumber
    );


    // ตรวจสอบว่าพบหน้าที่ต้องการหรือไม่
    if (!selectedPage) {

        console.error("ไม่พบ page" + pageNumber);

        return;

    }


    // บันทึกหน้าปัจจุบัน
    currentPage = pageNumber;


    // ซ่อนทุกหน้า
    document.querySelectorAll(".page").forEach(function (page) {

        page.classList.remove("active");

    });


    // แสดงหน้าที่เลือก
    selectedPage.classList.add("active");


    // ======================================
    // เปลี่ยนจุดบอกหน้าปัจจุบัน
    // ======================================

    document.querySelectorAll(".dot").forEach(function (dot, index) {

        dot.classList.toggle(
            "active-dot",
            index === pageNumber - 1
        );

    });


    // ======================================
    // ปุ่มย้อนกลับ
    // ======================================

    const backBtn = document.getElementById("backBtn");

    if (backBtn) {

        backBtn.style.display =
            pageNumber === 1 ? "none" : "block";

    }


    // ======================================
    // ปุ่มหน้าถัดไป
    // ======================================

    const nextBtn = document.getElementById("nextBtn");

    if (nextBtn) {

        nextBtn.style.display =
            pageNumber === 3 ? "none" : "block";

    }


    // ======================================
    // เริ่มพิมพ์ข้อความเมื่อเข้าสู่หน้า 2
    // ======================================

    if (pageNumber === 2 && !typingStarted) {

        typingStarted = true;

        startTyping();

    }


    // เลื่อนหน้าจอกลับด้านบน
    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}


// ==========================================
// 5. NEXT PAGE : ไปหน้าถัดไป
// ==========================================

function nextPage(number) {

    // ป้องกันการกดซ้ำ
    if (changingPage) {

        return;

    }


    // หากไม่มีการส่งหมายเลขหน้า ให้ไปหน้าถัดไป
    const targetPage = number || currentPage + 1;


    // ตรวจสอบหมายเลขหน้า
    if (targetPage < 1 || targetPage > 3) {

        return;

    }


    // ======================================
    // หน้า 1 ไปหน้า 2 : เปิดซองจดหมาย
    // ======================================

    if (currentPage === 1 && targetPage === 2) {

        changingPage = true;

        const envelope = document.getElementById("envelope");


        // เพิ่ม class open เพื่อเปิดซอง
        if (envelope) {

            envelope.classList.add("open");

        }


        // รอแอนิเมชันเปิดซอง 500 มิลลิวินาที
        setTimeout(function () {

            showPage(2);

            changingPage = false;

        }, 500);

        return;

    }


    // ======================================
    // หน้า 2 ไปหน้า 3
    // ======================================

    showPage(targetPage);

}


// ==========================================
// 6. PREVIOUS PAGE : ย้อนกลับ
// ==========================================

function prevPage() {

    // ถ้าอยู่หน้าแรก ไม่ต้องทำอะไร
    if (currentPage <= 1 || changingPage) {

        return;

    }


    // ย้อนกลับหนึ่งหน้า
    showPage(currentPage - 1);

}


// ==========================================
// 7. TYPEWRITER : เอฟเฟกต์พิมพ์ข้อความ
// ==========================================

function startTyping() {

    const typingText = document.getElementById("typing-text");

    const cursor = document.getElementById("cursor");


    // ตรวจสอบกล่องข้อความ
    if (!typingText) {

        console.error("ไม่พบ typing-text");

        return;

    }


    // ล้างตัวจับเวลาเก่าหากมี
    if (typingTimer !== null) {

        clearTimeout(typingTimer);

        typingTimer = null;

    }


    // ล้างข้อความก่อนเริ่มพิมพ์
    typingText.textContent = "";


    // แสดงเคอร์เซอร์
    if (cursor) {

        cursor.style.display = "inline-block";

    }


    // ตำแหน่งตัวอักษร
    let index = 0;


    // ฟังก์ชันพิมพ์ทีละตัว
    function typeCharacter() {

        if (index < letterMessage.length) {

            // เพิ่มตัวอักษรลงในกล่องข้อความ
            typingText.textContent +=
                letterMessage.charAt(index);

            // ไปตัวอักษรถัดไป
            index++;


            // ตั้งเวลาพิมพ์ตัวต่อไป
            typingTimer = setTimeout(
                typeCharacter,
                55
            );

        } else {

            // เมื่อพิมพ์เสร็จ
            typingTimer = null;

        }

    }


    // เริ่มพิมพ์ข้อความ
    typeCharacter();

}


// ==========================================
// 8. DOT NAVIGATION : กดจุดเพื่อเปลี่ยนหน้า
// ==========================================

document.querySelectorAll(".dot").forEach(function (dot, index) {

    dot.addEventListener("click", function () {

        // ป้องกันการเปลี่ยนหน้าระหว่างเปิดซอง
        if (changingPage) {

            return;

        }


        // เปลี่ยนหน้าให้ตรงกับจุดที่กด
        const targetPage = index + 1;


        // หากกดจุดหน้า 2 หรือ 3 ให้เปลี่ยนหน้าได้
        if (targetPage === 1) {

            showPage(1);

        } else {

            // เปิดซองก่อน หากยังอยู่หน้าแรก
            if (currentPage === 1) {

                const envelope = document.getElementById("envelope");

                if (envelope) {

                    envelope.classList.add("open");

                }

            }

            showPage(targetPage);

        }

    });

});


// ==========================================
// 9. INITIAL PAGE : เริ่มต้นเว็บไซต์
// ==========================================

// แสดงหน้าแรกเมื่อโหลด JavaScript
showPage(1);


// ==========================================
// 10. MUSIC SYSTEM : ระบบเพลงพื้นหลัง
// ==========================================

// เรียกตัวเล่นเพลง
const bgMusic = document.getElementById("bgMusic");

// เรียกปุ่มเพลง
const musicBtn = document.getElementById("musicBtn");


// ตั้งค่าเพลง
if (bgMusic) {

    bgMusic.loop = true;

    bgMusic.volume = 0.8;

    bgMusic.muted = false;

    bgMusic.preload = "auto";

}


// ==========================================
// 11. UPDATE MUSIC BUTTON : เปลี่ยนข้อความปุ่ม
// ==========================================

function updateMusicButton() {

    if (!bgMusic || !musicBtn) {

        return;

    }


    // ตรวจสอบสถานะเพลง
    if (!bgMusic.paused && !bgMusic.ended) {

        musicBtn.textContent = "🔇 ปิดเพลง";

    } else {

        musicBtn.textContent = "🎵 เปิดเพลง";

    }

}


// ==========================================
// 12. TOGGLE MUSIC : เปิดและปิดเพลง
// ==========================================

async function toggleMusic() {

    // ตรวจสอบระบบเพลง
    if (!bgMusic || !musicBtn) {

        console.error("ไม่พบระบบเพลง");

        return;

    }


    // หากเพลงกำลังเล่น ให้หยุดเพลง
    if (!bgMusic.paused) {

        bgMusic.pause();

        updateMusicButton();

        return;

    }


    // หากเพลงหยุด ให้เริ่มเล่น
    try {

        bgMusic.muted = false;

        await bgMusic.play();

        updateMusicButton();

    } catch (error) {

        console.error("Music Error:", error);

        musicBtn.textContent = "⚠️ เล่นเพลงไม่ได้";

    }

}


// ==========================================
// 13. MUSIC EVENTS : ตรวจสอบสถานะเพลง
// ==========================================

if (bgMusic) {

    // เมื่อเพลงเริ่มเล่น
    bgMusic.addEventListener(
        "play",
        updateMusicButton
    );


    // เมื่อเพลงหยุด
    bgMusic.addEventListener(
        "pause",
        updateMusicButton
    );


    // เมื่อเพลงจบ
    bgMusic.addEventListener(
        "ended",
        updateMusicButton
    );


    // เมื่อเกิดข้อผิดพลาดในการโหลดเพลง
    bgMusic.addEventListener("error", function () {

        console.error(
           "โหลดไฟล์ music/backgroung.mp3 ไม่สำเร็จ"
        );

        if (musicBtn) {

            musicBtn.textContent = "⚠️ ไม่พบไฟล์เพลง";

        }

    });

}


// ==========================================
// 14. CONNECT MUSIC BUTTON : เชื่อมปุ่มกับระบบเพลง
// ==========================================

// จุดที่แก้สำคัญ: เมื่อกดปุ่ม จะเรียก toggleMusic()
if (musicBtn) {

    musicBtn.addEventListener("click", toggleMusic);

} else {

    console.error("ไม่พบปุ่ม musicBtn ใน HTML");

}


// ==========================================
// 15. INITIAL MUSIC : ตั้งค่าปุ่มเริ่มต้น
// ==========================================

updateMusicButton();