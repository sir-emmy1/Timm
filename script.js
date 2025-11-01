/* -------------------------
   Replace these values:
   - phoneNumberIntl: for WhatsApp (no +, no spaces) e.g. 2348054548891
   - phoneNumberTel: for tel: links (can use 08054548891 or +2348054548891)
   - emailAddress: your mom's email
------------------------- */
const phoneNumberIntl = "07054377829"; // WhatsApp international (replace)
const phoneNumberTel = "+2349013404723"; // tel: link (replace with +234.. or local 080...)
const emailAddress = "siremmy7111@yahoo.com"; // replace

// Basic DOM
const nameInput = document.getElementById("nameInput");
const emailInput = document.getElementById("emailInput");
const messageInput = document.getElementById("messageInput");

const whatsappBtn = document.getElementById("whatsappBtn");
const smsBtn = document.getElementById("smsBtn");
const emailBtn = document.getElementById("emailBtn");
const callBtn = document.getElementById("callBtn");

const popup = document.getElementById("popup");
const yearSpan = document.getElementById("year");
if (yearSpan) yearSpan.textContent = new Date().getFullYear();
const directEmail = document.getElementById("directEmail");
if (directEmail) directEmail.href = `mailto:${emailAddress}`;

// TYPEWRITER effect in hero
const typedEl = document.getElementById("typed");
const roles = ["Registered Nurse", "Emergency Response Specialist", "Patient Educator", "Care Coordinator"];
let tIndex = 0, cIndex = 0, deleting = false;
function typeTick(){
  const current = roles[tIndex];
  if(!deleting){
    typedEl.textContent = current.slice(0, ++cIndex);
    if(cIndex === current.length){ deleting = true; setTimeout(typeTick,1200); return; }
  } else {
    typedEl.textContent = current.slice(0, --cIndex);
    if(cIndex === 0){ deleting = false; tIndex = (tIndex+1)%roles.length; }
  }
  setTimeout(typeTick, deleting ? 60 : 80);
}
if(typedEl) typeTick();

// Reveal on scroll using IntersectionObserver
const reveals = document.querySelectorAll(".reveal");
const io = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add("visible");
      // if you want one-time reveal, unobserve
      io.unobserve(entry.target);
    }
  });
},{threshold: 0.12});
reveals.forEach(r => io.observe(r));

// Popup helpers
function showPopup(text = "✅ Message ready to send!"){
  popup.textContent = text;
  popup.classList.add("show");
  // hide after 2.5s
  setTimeout(()=> popup.classList.remove("show"), 2500);
}

// After opening external app, show "Your message has been sent!"
function confirmSent(delay = 1600){
  setTimeout(()=> showPopup("✅ Your message has been sent!"), delay);
}

// Validation
function validFields(){
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();
  if(!name || !email || !message){
    alert("Please fill in name, email and message before sending.");
    return false;
  }
  return {name,email,message};
}

/* -------------------------
   BUTTON ACTIONS
------------------------- */
// WhatsApp
whatsappBtn.addEventListener("click", ()=>{
  const vals = validFields();
  if(!vals) return;
  const text = `Hello, my name is ${vals.name}.\nEmail: ${vals.email}\n\n${vals.message}`;
  const url = `https://wa.me/${phoneNumberIntl}?text=${encodeURIComponent(text)}`;
  showPopup("✅ Opening WhatsApp...");
  window.open(url, "_blank");
  confirmSent(2000);
  // keep form values — you can clear if needed: document.getElementById('contactForm').reset();
});

// SMS (mobile)
smsBtn.addEventListener("click", ()=>{
  const vals = validFields();
  if(!vals) return;
  const smsBody = `From: ${vals.name} (${vals.email})\n${vals.message}`;
  const url = `sms:${phoneNumberTel}?body=${encodeURIComponent(smsBody)}`;
  showPopup("✅ Opening SMS app...");
  // Attempt to open in same tab (mobile)
  window.location.href = url;
  confirmSent(1800);
});

// Email (mailto)
emailBtn.addEventListener("click", ()=>{
  const vals = validFields();
  if(!vals) return;
  const subject = `Message from ${vals.name}`;
  const body = `From: ${vals.name} (${vals.email})\n\n${vals.message}`;
  const url = `mailto:${emailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  showPopup("✅ Opening email app...");
  window.location.href = url;
  confirmSent(1600);
});

// Call
callBtn.addEventListener("click", ()=>{
  showPopup("📞 Opening phone dialer...");
  window.location.href = `tel:${phoneNumberTel}`;
  // It's reasonable to show sent confirmation for call as well (customize if you want)
  confirmSent(2000);
});

/* Smooth scroll for anchor nav */
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', (e)=>{
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    if(target) target.scrollIntoView({behavior:'smooth', block:'start'});
  });
});


