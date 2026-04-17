// ===== 1. ประกาศตัวแปร (Variable Declaration) =====
// เหล่านี้คือข้อมูลหลักของเกม
let cookies = 0;              // จำนวนคุกกี้ทั้งหมด
let clickPower = 1;           // ได้คุกกี้กี่อันต่อการคลิก
let cookiesPerSecond = 0;     // ได้คุกกี้กี่อันต่อวินาที

// ตัวแปรติดตามการซื้อ upgrade
let hasMultiplierUpgrade = false;    // ซื้อ +5 upgrade หรือยัง?
let hasAutoUpgrade1 = false;        // ซื้อ auto 1/นาที หรือยัง?
let hasAutoUpgrade2 = false;        // ซื้อ auto 1/5วินาที หรือยัง?

// ราคาของ upgrade
const MULTIPLIER_COST = 50;
const AUTO1_COST = 150;
const AUTO2_COST = 500;

// ===== 2. เลือก DOM Elements (Get HTML Elements) =====
// document.getElementById() = เลือกธาตุ HTML ตามชื่อ id
const cookieButton = document.getElementById('cookieButton');
const cookieCountDisplay = document.getElementById('cookieCount');
const perClickDisplay = document.getElementById('perClick');
const perSecondDisplay = document.getElementById('perSecond');

const upgradeMultiplierBtn = document.getElementById('upgradeMultiplier');
const upgradeAuto1Btn = document.getElementById('upgradeAuto1');
const upgradeAuto2Btn = document.getElementById('upgradeAuto2');

// ===== 3. ฟังก์ชันอัปเดตแสดงผล =====
// ฟังก์ชันนี้รับผิดชอบการแสดงตัวเลขบนหน้าจอ
function updateDisplay() {
    // Math.floor() = ตัดเศษส่วนให้เป็นจำนวนเต็ม
    cookieCountDisplay.textContent = Math.floor(cookies);
    perClickDisplay.textContent = `+${clickPower}`;
    perSecondDisplay.textContent = `+${cookiesPerSecond.toFixed(2)}`;
    
    // อัปเดตปุ่มให้สามารถกดหรือไม่กดได้ตามคุกกี้
    upgradeMultiplierBtn.disabled = cookies < MULTIPLIER_COST;
    upgradeAuto1Btn.disabled = cookies < AUTO1_COST;
    upgradeAuto2Btn.disabled = cookies < AUTO2_COST;
}

// ===== 4. ฟังก์ชันเมื่อคลิกคุกกี้ =====
function clickCookie() {
    // เพิ่มจำนวนคุกกี้ตามค่า clickPower
    cookies += clickPower;
    updateDisplay();
}

// ===== 5. ฟังก์ชันซื้อ Upgrade Multiplier (เพิ่มจากแค่ +1 เป็น +5) =====
function buyMultiplierUpgrade() {
    // ตรวจสอบว่าคุกกี้เพียงพอหรือไม่
    if (cookies >= MULTIPLIER_COST && !hasMultiplierUpgrade) {
        // ลบคุกกี้ตามราคา
        cookies -= MULTIPLIER_COST;
        
        // เปลี่ยน clickPower จาก 1 เป็น 5
        clickPower = 5;
        
        // ทำเครื่องหมายว่าซื้อแล้ว
        hasMultiplierUpgrade = true;
        
        // ปุ่มจะปิดใช้งานแล้ว
        upgradeMultiplierBtn.disabled = true;
        
        updateDisplay();
        alert('✨ Upgraded! Now you get +5 per click!');
    }
}

// ===== 6. ฟังก์ชันซื้อ Auto Upgrade 1 (ได้ 1 คุกกี้ต่อ 1 นาที) =====
function buyAutoUpgrade1() {
    if (cookies >= AUTO1_COST && !hasAutoUpgrade1) {
        cookies -= AUTO1_COST;
        hasAutoUpgrade1 = true;
        
        // เพิ่ม cookiesPerSecond (1 นาที = 60 วินาที, ดังนั้น 1/60)
        cookiesPerSecond += 1 / 60;
        
        upgradeAuto1Btn.disabled = true;
        updateDisplay();
        alert('🤖 Auto Clicker active! +1 cookie every minute');
    }
}

// ===== 7. ฟังก์ชันซื้อ Auto Upgrade 2 (ได้ 1 คุกกี้ต่อ 5 วินาที) =====
function buyAutoUpgrade2() {
    if (cookies >= AUTO2_COST && !hasAutoUpgrade2) {
        cookies -= AUTO2_COST;
        hasAutoUpgrade2 = true;
        
        // เพิ่ม cookiesPerSecond (ทุก 5 วินาที = 1/5 ต่อวินาที)
        cookiesPerSecond += 1 / 5;
        
        upgradeAuto2Btn.disabled = true;
        updateDisplay();
        alert('⚙️ Super Bot active! +1 cookie every 5 seconds');
    }
}

// ===== 8. ฟังก์ชันทำให้ Cookies เพิ่มอัตโนมัติ =====
// setInterval() = ทำงานซ้ำๆ ทุกระยะเวลา (หน่วยเป็นมิลลิวินาที)
// 1000 มิลลิวินาที = 1 วินาที
function autoIncrement() {
    // เพิ่มคุกกี้ตามค่า cookiesPerSecond ทุกวินาที
    cookies += cookiesPerSecond;
    updateDisplay();
}

// ===== 9. ต่อ Event Listeners (Event Handler) =====
// addEventListener() = ฟังเหตุการณ์และทำงานเมื่อมีการคลิก
cookieButton.addEventListener('click', clickCookie);
upgradeMultiplierBtn.addEventListener('click', buyMultiplierUpgrade);
upgradeAuto1Btn.addEventListener('click', buyAutoUpgrade1);
upgradeAuto2Btn.addEventListener('click', buyAutoUpgrade2);

// ===== 10. เริ่มการทำงานอัตโนมัติ =====
// setInterval(ฟังก์ชัน, เวลา) = ทำฟังก์ชันซ้ำทุกเวลาที่กำหนด
setInterval(autoIncrement, 1000);

// ===== 11. เรียกแสดงผลครั้งแรก =====
updateDisplay();