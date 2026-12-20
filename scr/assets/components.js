// Shared header/footer: edit here once, updates all pages.
const NAV=[["index.html","หน้าแรก"],["products.html","สินค้าทั้งหมด"],["categories.html","หมวดหมู่สินค้า"],["about.html","เกี่ยวกับเรา"],["contact.html","ติดต่อเรา/ขอใบเสนอราคา"]];
const page=document.body.dataset.page;
const logo=`<span class="logo-ph">ใส่รูปโลโก้</span>`;
const header=`
<div class="topbar"><div class="container"><div><span>ฝ่ายขาย: 0815679559</span><span>จันทร์–ศุกร์ 08:30–17:30 น.</span></div><div>LINE OA: @company-electric</div></div></div>
<header class="header"><div class="container">
 <a class="brand" href="index.html">${logo}<span><b>หจก.พูนสวัสดิ์ซัพพลาย</b><small>อุปกรณ์ไฟฟ้าโรงงานอุตสาหกรรม</small></span></a>
 <button class="menu-btn" aria-label="เปิดเมนู" aria-expanded="false" aria-controls="nav">☰<span> เมนู</span></button>
 <nav class="nav" id="nav">${NAV.map(([h,t])=>`<a href="${h}"${h===page?' aria-current="page"':''}>${t}</a>`).join("")}</nav>
</div></header>`;
const footer=`
<footer class="footer"><div class="container footer__grid">
 <div><a class="brand" href="index.html">${logo}<span><b>หจก.พูนสวัสดิ์ซัพพลาย</b><small>Industrial Electrical Supply</small></span></a>
 <p class="footer__about">ผู้จัดจำหน่ายอุปกรณ์ไฟฟ้าโรงงานอุตสาหกรรม ระบบควบคุมอัตโนมัติ และอุปกรณ์ไฟฟ้าโครงการ</p></div>
 <div><h4>เมนูหลัก</h4><ul>${NAV.map(([h,t])=>`<li><a href="${h}">${t}</a></li>`).join("")}</ul></div>
 <div><h4>หมวดหมู่สินค้า</h4><ul><li>อุปกรณ์ป้องกันและตัดตอนไฟฟ้า</li><li>ตู้ควบคุมไฟฟ้าและสวิตช์บอร์ด</li><li>ระบบอัตโนมัติและควบคุมมอเตอร์</li><li>สายไฟฟ้าและรางเดินสาย</li><li>ระบบส่องสว่างอุตสาหกรรม</li></ul></div>
 <div><h4>ข้อมูลติดต่อบริษัท</h4><ul><li>989/25 ต.ท้ายบ้านใหม่ อ.เมืองสมุทรปราการ จ.สมุทรปราการ 10280</li><li><a href="tel:0815679559">0815679559</a></li><li><a href="mailto:poonsawat.supply@hotmail.com">poonsawat.supply@hotmail.com</a></li><li>LINE OA: @company-electric</li></ul></div>
</div>
<div class="footer__copy"><div class="container"><span>© 2026 หจก.พูนสวัสดิ์ซัพพลาย — สงวนลิขสิทธิ์</span><span>สั่งซื้อและสอบถามราคาผ่าน LINE Official Account เท่านั้น</span></div></div></footer>`;
document.getElementById("site-header").innerHTML=header;
document.getElementById("site-footer").innerHTML=footer;
const btn=document.querySelector(".menu-btn"),nav=document.getElementById("nav");
btn.addEventListener("click",()=>{const o=nav.classList.toggle("open");btn.setAttribute("aria-expanded",o);btn.firstChild.textContent=o?"✕":"☰"});
