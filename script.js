function openModal(title, desc){
  document.getElementById('modal').style.display='block';
  document.getElementById('modal-title').innerText=title;
  document.getElementById('modal-desc').innerText=desc;
}
function closeModal(){
  document.getElementById('modal').style.display='none';
}

// Auto-set footer year
const y = document.getElementById('year');
if (y) {
  y.textContent = new Date().getFullYear();
}
