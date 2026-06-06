
var mailCtx = "";

function pokaziSek(id) {
    var ids = ["placeholder","bingo","kviz","whiteboard","visionboard","kanban"];
    for (var i = 0; i < ids.length; i++) {
        document.getElementById("sek-" + ids[i]).classList.remove("vidljiva");
    }
    document.getElementById("sek-" + id).classList.add("vidljiva");
    var btns = document.querySelectorAll(".sfz-nav button");
    for (var j = 0; j < btns.length; j++) btns[j].classList.remove("aktivan");
    var b = document.getElementById("btn-" + id);
    if (b) b.classList.add("aktivan");
    if (id === "bingo" && !window.bingoOk) initBingo();
    if (id === "kviz"  && !window.kvizOk)  initKviz();
    if (id === "whiteboard" && !window.wbOk) initWB();
    if (id === "kanban" && !window.kbOk) initKB();
}

function otvoriModal(id) { document.getElementById(id).classList.add("open"); }
function zatvoriModal(id) { document.getElementById(id).classList.remove("open"); }

function otvoriMail(ctx) {
    mailCtx = ctx;
    document.getElementById("m-email").value = "";
    otvoriModal("m-mail");
    setTimeout(function(){ document.getElementById("m-email").focus(); }, 80);
}
function posaljiMail() {
    var email = document.getElementById("m-email").value.trim();
    if (!email || email.indexOf("@") < 0) { alert("Unesite ispravnu e-mail adresu."); return; }
    var n = { bingo:"Bingo", kviz:"Kviz", wb:"Whiteboard", vb:"Visual Board", kb:"Kanban Board" };
    var sub = encodeURIComponent("IPI Akademija - " + (n[mailCtx] || "Student Fun Zone"));
    var bod = encodeURIComponent("Pozdrav!\n\nDijeljenje sadrzaja Student Fun Zone.\nLink: " + window.location.href + "\n\nIPI Akademija");
    window.location.href = "mailto:" + email + "?subject=" + sub + "&body=" + bod;
    zatvoriModal("m-mail");
}

// Zatvori modal klikom van
var mBgs = document.querySelectorAll(".modal-bg");
for (var mi = 0; mi < mBgs.length; mi++) {
    mBgs[mi].addEventListener("click", (function(el){ return function(e){ if(e.target===el) el.classList.remove("open"); }; })(mBgs[mi]));
}

// ---- BINGO ----
window.bingoOk = false;
var bingoTekst = [
    "Putovao van zemlje","Letio avionom","Ima vise od troje brace","Ima pet ljubimaca","Voli kisele krastavce",
    "Igra kosarku","Voli Disney filmove","Voli crtati","Voli HTML","Zna romski",
    "Omiljena boja narancasta","Ne voli plazu","SLOBODAN PROSTOR","Dobar u matematici","Nema ljubimaca",
    "Ne voli cokoladu","Boji se pauka","Voli kolacice","Svira instrument","Alergican na macke",
    "Rodjendan u oktobru","Voli sir","Igra online igre","Ne voli pizzu","Voli pjevati"
];
function initBingo() {
    window.bingoOk = true;
    var g = document.getElementById("bingo-grid");
    g.innerHTML = "";
    for (var i = 0; i < 25; i++) {
        var c = document.createElement("div");
        c.className = "bingo-cell" + (i===12?" slobodan":"");
        c.textContent = bingoTekst[i];
        if (i !== 12) {
            c.onclick = (function(cell){ return function(){
                cell.classList.toggle("oznacen");
                checkBingo();
            }; })(c);
        }
        g.appendChild(c);
    }
    document.getElementById("bingo-win").style.display = "none";
}
function checkBingo() {
    var cells = document.getElementById("bingo-grid").children;
    var m = [];
    for (var i = 0; i < 25; i++) m.push(cells[i].classList.contains("oznacen") || cells[i].classList.contains("slobodan"));
    var lin = [[0,1,2,3,4],[5,6,7,8,9],[10,11,12,13,14],[15,16,17,18,19],[20,21,22,23,24],
               [0,5,10,15,20],[1,6,11,16,21],[2,7,12,17,22],[3,8,13,18,23],[4,9,14,19,24],
               [0,6,12,18,24],[4,8,12,16,20]];
    for (var l = 0; l < lin.length; l++) {
        var ok = true;
        for (var x = 0; x < lin[l].length; x++) { if (!m[lin[l][x]]) { ok=false; break; } }
        if (ok) { document.getElementById("bingo-win").style.display="block"; return; }
    }
}
function resetBingo() { window.bingoOk=false; initBingo(); }

// ---- KVIZ ----
window.kvizOk = false;
var kvizQ = [
    {p:"Sta znaci HTML?", o:["HyperText Markup Language","High Tech Modern Language","HyperText Messaging","Home Tool Markup Language"], t:0},
    {p:"Koja CSS svojstvo mijenja boju teksta?", o:["font-color","text-color","color","foreground"], t:2},
    {p:"Koji HTML tag pravi hipervezu?", o:["link","a","href","url"], t:1},
    {p:"Sta je JavaScript?", o:["Jezik za baze podataka","Jezik za stiliziranje","Skriptni jezik za web","Markup jezik"], t:2},
    {p:"Koji CSS display prikazuje elemente u redu?", o:["block","flex","inline","grid"], t:2},
    {p:"Koji HTML tag za unos podataka?", o:["form","input","field","data"], t:1},
    {p:"Sta radi document.getElementById?", o:["Kreira element","Brise element","Pronalazi element po ID","Mijenja CSS"], t:2},
    {p:"Selektor za CSS klasu box?", o:["#box","box",".box","*box"], t:2},
    {p:"Sta je localStorage?", o:["Pohrana na serveru","Pohrana u browseru","Pohrana u bazu","Cloud"], t:1},
    {p:"Event za klik misa?", o:["onhover","onmouseenter","onclick","onpress"], t:2}
];
var kvizI=0, kvizSkor=0, kvizOdg=false;
function initKviz() {
    window.kvizOk=true; kvizI=0; kvizSkor=0; kvizOdg=false;
    document.getElementById("kviz-result").style.display="none";
    document.getElementById("kviz-q").style.display="";
    document.getElementById("kviz-br").style.display="";
    document.getElementById("kviz-bar").style.display="";
    renderKviz();
}
function renderKviz() {
    if (kvizI >= kvizQ.length) { showResult(); return; }
    var q = kvizQ[kvizI];
    document.getElementById("kviz-fill").style.width = ((kvizI/kvizQ.length)*100)+"%";
    document.getElementById("kviz-br").textContent = "Pitanje "+(kvizI+1)+" od "+kvizQ.length;
    document.getElementById("kviz-q").textContent = q.p;
    document.getElementById("kviz-fb").style.display="none";
    document.getElementById("kviz-next").style.display="none";
    var opts = document.getElementById("kviz-opts");
    opts.innerHTML = "";
    for (var i = 0; i < q.o.length; i++) {
        var btn = document.createElement("button");
        btn.className = "kviz-opt";
        btn.textContent = (i+1)+". "+q.o[i];
        btn.onclick = (function(idx){ return function(){ odgovori(idx); }; })(i);
        opts.appendChild(btn);
    }
    kvizOdg = false;
}
function odgovori(idx) {
    if (kvizOdg) return; kvizOdg=true;
    var q = kvizQ[kvizI];
    var btns = document.getElementById("kviz-opts").querySelectorAll(".kviz-opt");
    for (var i = 0; i < btns.length; i++) {
        btns[i].onclick = null;
        if (i===q.t) btns[i].classList.add("tacno");
        else if (i===idx) btns[i].classList.add("netacno");
    }
    var fb = document.getElementById("kviz-fb");
    fb.style.display="block";
    if (idx===q.t) { kvizSkor++; fb.style.background="#dcfce7"; fb.style.color="#2d7a3a"; fb.textContent="Tacno!"; }
    else { fb.style.background="#fee2e2"; fb.style.color="#e74c3c"; fb.textContent="Netacno. Tacan: "+q.o[q.t]; }
    document.getElementById("kviz-next").style.display="inline-block";
}
function kvizSljedece() { kvizI++; renderKviz(); }
function showResult() {
    document.getElementById("kviz-q").style.display="none";
    document.getElementById("kviz-br").style.display="none";
    document.getElementById("kviz-opts").innerHTML="";
    document.getElementById("kviz-fb").style.display="none";
    document.getElementById("kviz-next").style.display="none";
    document.getElementById("kviz-score").textContent=kvizSkor+"/"+kvizQ.length;
    var pct=(kvizSkor/kvizQ.length)*100;
    document.getElementById("kviz-msg").textContent=pct>=80?"Odlicno!":pct>=60?"Dobro, nastavi!":"Treba vise vjezbe!";
    document.getElementById("kviz-result").style.display="block";
    document.getElementById("kviz-fill").style.width="100%";
}
function kvizRestart() { window.kvizOk=false; initKviz(); }

// ---- WHITEBOARD ----
window.wbOk = false;
var wbCrtam=false, wbModAkt="crtaj";
function initWB() {
    window.wbOk=true;
    var c = document.getElementById("wb-canvas");
    var ctx = c.getContext("2d");
    ctx.lineCap="round"; ctx.lineJoin="round";
    function pos(e) {
        var r=c.getBoundingClientRect(), sx=c.width/r.width, sy=c.height/r.height;
        if (e.touches&&e.touches.length>0) return {x:(e.touches[0].clientX-r.left)*sx, y:(e.touches[0].clientY-r.top)*sy};
        return {x:(e.clientX-r.left)*sx, y:(e.clientY-r.top)*sy};
    }
    c.addEventListener("mousedown", function(e){ wbCrtam=true; var p=pos(e); ctx.beginPath(); ctx.moveTo(p.x,p.y); e.preventDefault(); });
    c.addEventListener("mousemove", function(e){
        if (!wbCrtam) return;
        var p=pos(e), v=parseInt(document.getElementById("wb-vel").value);
        if (wbModAkt==="brisi") { ctx.clearRect(p.x-v*2,p.y-v*2,v*4,v*4); }
        else { ctx.lineWidth=v; ctx.strokeStyle=document.getElementById("wb-boja").value; ctx.lineTo(p.x,p.y); ctx.stroke(); ctx.beginPath(); ctx.moveTo(p.x,p.y); }
        e.preventDefault();
    });
    c.addEventListener("mouseup", function(){ wbCrtam=false; });
    c.addEventListener("mouseleave", function(){ wbCrtam=false; });
    c.addEventListener("touchstart", function(e){ wbCrtam=true; var p=pos(e); ctx.beginPath(); ctx.moveTo(p.x,p.y); e.preventDefault(); },{passive:false});
    c.addEventListener("touchmove", function(e){
        if (!wbCrtam) return;
        var p=pos(e), v=parseInt(document.getElementById("wb-vel").value);
        if (wbModAkt==="brisi") { ctx.clearRect(p.x-v*2,p.y-v*2,v*4,v*4); }
        else { ctx.lineWidth=v; ctx.strokeStyle=document.getElementById("wb-boja").value; ctx.lineTo(p.x,p.y); ctx.stroke(); ctx.beginPath(); ctx.moveTo(p.x,p.y); }
        e.preventDefault();
    },{passive:false});
    c.addEventListener("touchend", function(){ wbCrtam=false; });
}
function wbMod(m) {
    wbModAkt=m;
    document.getElementById("wb-bcrtaj").className=(m==="crtaj"?"ak":"");
    document.getElementById("wb-bbrisi").className=(m==="brisi"?"ak":"");
    document.getElementById("wb-canvas").style.cursor=(m==="brisi"?"cell":"crosshair");
}
function wbOcisti() {
    if (confirm("Obrisati cijeli whiteboard?")) {
        var c=document.getElementById("wb-canvas");
        c.getContext("2d").clearRect(0,0,c.width,c.height);
    }
}
function wbPNG() {
    var a=document.createElement("a");
    a.download="whiteboard.png";
    a.href=document.getElementById("wb-canvas").toDataURL("image/png");
    a.click();
}
function wbPDF() {
    var img=document.getElementById("wb-canvas").toDataURL("image/png");
    var w=window.open("","_blank");
    w.document.open();
    w.document.write("<!DOCTYPE html><html><head><title>Whiteboard</title></head><body style='margin:0'><img src='" + img + "' style='max-width:100%'></body></html>");
    w.document.close();
    setTimeout(function(){ w.print(); },600);
}

// ---- VISION BOARD ----
var vbBI=0, vbBoje=["c1","c2","c3","c4","c5","c6"];
var vbSl=["slike/slika1.png","slike/slika2.png","slike/slika3.png","slike/slika4.png"], vbSI=0;
var vbCit=["Znanje je moc - Bacon","Ucenje ne iscrpljuje um - da Vinci","Obrazovanje je oruzje - Mandela","Vjeruj u svoje snove - Roosevelt","Uspjeh su mali napori - Collier"], vbCI=0;
function vbPoz() {
    var pl=document.getElementById("vb-ploca");
    var pw=pl.offsetWidth||500, ph=pl.offsetHeight||440;
    return {l:Math.floor(Math.random()*Math.max(pw-200,40))+"px", t:Math.floor(Math.random()*Math.max(ph-130,20))+"px"};
}
function vbVuci(el) {
    var v=false,px,py,ol,ot;
    el.addEventListener("mousedown",function(e){
        if (e.target.className==="xbtn") return;
        v=true; px=e.clientX; py=e.clientY; ol=el.offsetLeft; ot=el.offsetTop; el.style.zIndex=50; e.preventDefault();
    });
    document.addEventListener("mousemove",function(e){ if (!v) return; el.style.left=(ol+e.clientX-px)+"px"; el.style.top=(ot+e.clientY-py)+"px"; });
    document.addEventListener("mouseup",function(){ if (v){ v=false; el.style.zIndex=10; } });
}
function vbX(el) {
    var b=document.createElement("button"); b.className="xbtn"; b.textContent="x";
    b.onclick=function(e){ e.stopPropagation(); el.parentNode.removeChild(el); };
    el.appendChild(b);
}
function vbMkEl(cls) {
    var el=document.createElement("div"); el.className="vb-item "+cls;
    var p=vbPoz(); el.style.left=p.l; el.style.top=p.t;
    vbVuci(el); vbX(el); return el;
}
function vbBiljeskica() {
    var el=vbMkEl(vbBoje[vbBI%6]); vbBI++;
    el.contentEditable="true"; el.textContent="Kliknite za uredjivanje...";
    el.onclick=function(){ if(this.textContent==="Kliknite za uredjivanje...") this.textContent=""; };
    document.getElementById("vb-ploca").appendChild(el);
}
function vbCitat() {
    var el=vbMkEl("vb-citat-el"); el.contentEditable="true";
    el.textContent=vbCit[vbCI%vbCit.length]; vbCI++;
    document.getElementById("vb-ploca").appendChild(el);
}
function vbSlika() {
    var el=vbMkEl("vb-slika-el");
    var img=document.createElement("img"); img.src=vbSl[vbSI%vbSl.length]; img.alt="slika"; vbSI++;
    el.appendChild(img); document.getElementById("vb-ploca").appendChild(el);
}
function vbSnimi() {
    var st=[], els=document.getElementById("vb-ploca").querySelectorAll(".vb-item");
    for (var i=0;i<els.length;i++){
        var el=els[i];
        var tip=el.classList.contains("vb-slika-el")?"s":el.classList.contains("vb-citat-el")?"c":"b";
        var sad=tip==="s"?el.querySelector("img").src:el.innerText.replace("x","").trim();
        st.push({tip:tip,kls:el.className,l:el.style.left,t:el.style.top,s:sad});
    }
    try{ localStorage.setItem("ipiVB",JSON.stringify(st)); alert("Snimljeno!"); }catch(e){ alert("Greska."); }
}
function vbUcitaj() {
    var d=null; try{ d=localStorage.getItem("ipiVB"); }catch(e){}
    if (!d){ alert("Nema snimljenih podataka."); return; }
    var ploca=document.getElementById("vb-ploca"); ploca.innerHTML="";
    var st=JSON.parse(d);
    for (var i=0;i<st.length;i++){
        var s=st[i], el=document.createElement("div"); el.className=s.kls; el.style.left=s.l; el.style.top=s.t;
        if (s.tip==="s"){ var img=document.createElement("img"); img.src=s.s; img.alt="slika"; el.appendChild(img); }
        else { el.contentEditable="true"; el.textContent=s.s; }
        vbVuci(el); vbX(el); ploca.appendChild(el);
    }
    alert("Ucitano!");
}
function vbOcisti(){ if(confirm("Obrisati cijelu plocu?")) document.getElementById("vb-ploca").innerHTML=""; }
function vbPDF(){
    var w=window.open("","_blank");
    var els=document.getElementById("vb-ploca").querySelectorAll(".vb-item");
    var txt="<!DOCTYPE html><html><head><title>Visual Board</title></head><body style='margin:20px;font-family:Arial'><h2>IPI Akademija - Visual Board</h2><hr>";
    for (var i=0;i<els.length;i++){
        if (!els[i].classList.contains("vb-slika-el")){
            txt+="<p style='padding:6px;background:#fffbe6;border-left:3px solid #e8a020;margin-bottom:6px'>"+els[i].innerText.replace("x","").trim()+"</p>";
        }
    }
    txt+="</body></html>";
    w.document.open(); w.document.write(txt); w.document.close();
    setTimeout(function(){ w.print(); },600);
}

// ---- KANBAN ----
window.kbOk=false;
var kbPov=null, kbBr=0;
function initKB() {
    if (window.kbOk) return; window.kbOk=true;
    var liste=document.querySelectorAll(".kb-lista");
    for (var i=0;i<liste.length;i++){
        (function(lista){
            lista.addEventListener("dragover",function(e){ e.preventDefault(); lista.classList.add("drag-over"); });
            lista.addEventListener("dragleave",function(){ lista.classList.remove("drag-over"); });
            lista.addEventListener("drop",function(e){
                e.preventDefault(); lista.classList.remove("drag-over");
                if (kbPov){ lista.appendChild(kbPov); kbPov.classList.remove("drag-active"); kbPov=null; kbBroji(); kbAutoSave(); }
            });
        })(liste[i]);
    }
    kbLoad(); kbBroji();
}
function kbMkTask(txt,id){
    var el=document.createElement("div"); el.className="kb-task"; el.draggable=true;
    el.id=id||("kbt"+(++kbBr));
    var tn=document.createTextNode(txt); el.appendChild(tn);
    var btn=document.createElement("button"); btn.className="kb-del"; btn.textContent="x";
    btn.onclick=function(e){ e.stopPropagation(); if(confirm("Obrisati?")){ el.parentNode.removeChild(el); kbBroji(); kbAutoSave(); } };
    el.appendChild(btn);
    el.addEventListener("dragstart",function(){ kbPov=this; var s=this; setTimeout(function(){ s.classList.add("drag-active"); },0); });
    el.addEventListener("dragend",function(){ this.classList.remove("drag-active"); });
    return el;
}
function kbDodaj(){
    var u=document.getElementById("m-zadatak");
    var t=u.value.trim(); if(!t){ alert("Unesite naziv."); return; }
    document.getElementById("kb-todo").appendChild(kbMkTask(t));
    u.value=""; zatvoriModal("m-dodaj"); kbBroji(); kbAutoSave();
}
function kbBroji(){
    var kols=["todo","prog","done"];
    for (var i=0;i<kols.length;i++){
        var n=document.getElementById("kb-"+kols[i]).querySelectorAll(".kb-task").length;
        document.getElementById("kb-br-"+kols[i]).textContent=n+" zadatak"+(n===1?"":"a");
    }
}
function kbAutoSave(){
    var d={}, kols=["todo","prog","done"];
    for (var i=0;i<kols.length;i++){
        d[kols[i]]=[];
        var ts=document.getElementById("kb-"+kols[i]).querySelectorAll(".kb-task");
        for (var j=0;j<ts.length;j++) d[kols[i]].push({id:ts[j].id,t:ts[j].childNodes[0].nodeValue.trim()});
    }
    try{ localStorage.setItem("ipiKB",JSON.stringify(d)); }catch(e){}
}
function kbLoad(){
    var d=null; try{ d=localStorage.getItem("ipiKB"); }catch(e){}
    if (!d) return;
    try{
        var p=JSON.parse(d), kols=["todo","prog","done"];
        for (var i=0;i<kols.length;i++){
            if (p[kols[i]]) for (var j=0;j<p[kols[i]].length;j++)
                document.getElementById("kb-"+kols[i]).appendChild(kbMkTask(p[kols[i]][j].t,p[kols[i]][j].id));
        }
    }catch(e){}
}
function kbSnimi(){ kbAutoSave(); alert("Snimljeno!"); }
function kbOtvoriDodaj(){
    document.getElementById("m-zadatak").value="";
    otvoriModal("m-dodaj");
    setTimeout(function(){ document.getElementById("m-zadatak").focus(); },80);
}
function kbOtvoriOcisti(){ otvoriModal("m-ocisti"); }
function kbOcisti(){
    var kols=["todo","prog","done"];
    for (var i=0;i<kols.length;i++) document.getElementById("kb-"+kols[i]).innerHTML="";
    zatvoriModal("m-ocisti"); kbBroji(); try{ localStorage.removeItem("ipiKB"); }catch(e){}
}
function kbPDF(){
    var w=window.open("","_blank");
    var kols=[{id:"todo",n:"TO DO"},{id:"prog",n:"IN PROGRESS"},{id:"done",n:"DONE"}];
    var h="<!DOCTYPE html><html><head><title>Kanban</title><style>body{font-family:Arial;padding:20px}.k{display:inline-block;width:30%;vertical-align:top;margin:0 1%}h3{color:#1a3a6b}ul{padding-left:18px}li{margin-bottom:5px}</style></head><body><h2>IPI Akademija - Kanban</h2><hr>";
    for (var i=0;i<kols.length;i++){
        var ts=document.getElementById("kb-"+kols[i].id).querySelectorAll(".kb-task");
        h+="<div class='k'><h3>"+kols[i].n+"</h3><ul>";
        if (ts.length===0) h+="<li><em>(nema)</em></li>";
        else for (var j=0;j<ts.length;j++) h+="<li>"+ts[j].childNodes[0].nodeValue.trim()+"</li>";
        h+="</ul></div>";
    }
    h+="</body></html>";
    w.document.open(); w.document.write(h); w.document.close();
    setTimeout(function(){ w.print(); },600);
}
document.getElementById("m-zadatak").addEventListener("keydown",function(e){
    if (e.key==="Enter") kbDodaj();
    if (e.key==="Escape") zatvoriModal("m-dodaj");
});
