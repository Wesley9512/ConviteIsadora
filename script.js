var FESTA = new Date("2026-12-12T20:30:00-03:00").getTime();
var WHATS = "5561984749969";
function tick(){
  var t = Math.max(0, FESTA - Date.now());
  document.getElementById('d').textContent = Math.floor(t/864e5);
  document.getElementById('h').textContent = Math.floor(t%864e5/36e5);
  document.getElementById('m').textContent = Math.floor(t%36e5/6e4);
  document.getElementById('s').textContent = Math.floor(t%6e4/1e3);
}
tick(); setInterval(tick, 1000);
document.getElementById('rsvp').addEventListener('submit', function(e){
  e.preventDefault();
  var nome = document.getElementById('fn').value.trim();
  var v = document.getElementById('fv').value;
  var q = document.getElementById('fq').value;
  var txt = "Olá, Isadora! Aqui é " + nome + ". " + v + " na sua festa de 15 anos. Pessoas: " + q + ".";
  window.open("https://wa.me/" + WHATS + "?text=" + encodeURIComponent(txt), "_blank", "noopener");
});
