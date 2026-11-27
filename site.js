(function(){
// Phrases : afficher / masquer la traduction
document.querySelectorAll(".phr button").forEach(function(b){b.addEventListener("click",function(){b.classList.toggle("open");b.setAttribute("aria-expanded",b.classList.contains("open"))})});
// Formulaire d'inscription -> message WhatsApp pré-rempli
var f=document.getElementById("insForm");if(!f)return;
var q=new URLSearchParams(location.search);
function pre(id,val){var s=document.getElementById(id);if(!s||!val)return;Array.prototype.forEach.call(s.options,function(o){if(o.value===val||o.text===val)s.value=o.value||o.text})}
pre("lg",q.get("langue"));pre("nv",q.get("niveau"));
f.addEventListener("submit",function(e){
  e.preventDefault();
  var d=new FormData(f),msg=document.getElementById("fmsg");msg.textContent="";
  var g=function(k){return String(d.get(k)||"").trim()};
  if(!g("prenom")||!g("nom")||!g("telephone")||!g("langue")||!g("niveau")){msg.textContent="Merci de remplir tous les champs obligatoires.";return}
  var t="Bonjour, je souhaite m’inscrire à FormSphere Academy.\n\nNom : "+g("prenom")+" "+g("nom")+"\nTéléphone : "+g("telephone")+"\nLangue : "+g("langue")+"\nNiveau : "+g("niveau");
  if(g("objectif"))t+="\nObjectif / disponibilités : "+g("objectif");
  window.open("https://wa.me/213660101089?text="+encodeURIComponent(t),"_blank","noopener");
});
})();
