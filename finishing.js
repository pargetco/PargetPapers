/* Edition 16 — editorial finishing. */
const heartMarkup=()=>"<svg class=\"heart-icon\" aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.35\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 20.1C10.7 18.9 3.1 14.1 3.1 8.6C3.1 3.7 9 2.7 12 7C15 2.7 20.9 3.7 20.9 8.6C20.9 14.1 13.3 18.9 12 20.1Z\"/></svg>";
const hawthornMarkup=()=> '<img class="hawthorn-print" src="'+hawthornPNG+'" alt="" width="480" height="82" decoding="async">';
function ornamentMarkup(tail=false){return '<div aria-hidden="true" class="print-ornament'+(tail?' tail':'')+'">'+hawthornMarkup()+'</div>'}
function finishEditorial(){
 const h=location.hash.slice(1)||"home",current=h.startsWith("chapter/")?"chapters":h.startsWith("recipe/")?"index":h;
 document.querySelectorAll("header nav a,header .brand").forEach(a=>{a.removeAttribute("aria-current");if(a.getAttribute("href")==="#"+current)a.setAttribute("aria-current",h===current?"page":"location")});
 const title=document.querySelector(".recipe-heading-text .eyebrow");if(title){const n=title.textContent.match(/^\d+/);if(n)title.textContent=title.textContent.replace(/^\d+/,"Recipe No. "+n[0].padStart(3,"0"))}
 const chapter=document.querySelector(".chapters");if(chapter)chapter.insertAdjacentHTML("afterbegin",ornamentMarkup());
 const about=document.querySelector(".about");if(about)about.insertAdjacentHTML("beforeend",ornamentMarkup(true));
 const body=document.querySelector(".recipe-body");if(body){body.querySelectorAll("h2").forEach(el=>{const m=el.textContent.match(/^(\d{2})\s+(.+)$/);if(m){el.textContent="";const no=document.createElement("span");no.className="folio-component";no.textContent=m[1]+".";el.append(no,document.createTextNode(m[2]))}});body.insertAdjacentHTML("beforeend",ornamentMarkup(true));const folio=document.createElement("div");folio.className="print-folio";folio.textContent="Parget Papers · Volume 01 · "+(title?.textContent.split(" / ")[0]||"Recipe");body.append(folio)}
 const colophon=document.querySelector(".colophon-ornament");if(colophon&&!colophon.firstChild)colophon.innerHTML=hawthornMarkup();
 const m=Number(new Intl.DateTimeFormat("en-GB",{month:"numeric",timeZone:"Europe/London"}).format(new Date()));
 document.body.dataset.season=seasonalEdits[m>=3&&m<=5?0:m>=6&&m<=8?1:m>=9&&m<=11?2:3][0];
 main.classList.remove("ink-transition");void main.offsetWidth;main.classList.add("ink-transition");
}
