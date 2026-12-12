import"./modulepreload-polyfill-P2Xu9kJm.js";var e=await(await fetch(`/logos/flow/manifest.json`)).json(),t=document.getElementById(`grid`),n=new Set([`02-classic-cobalt`,`06-classic-burgundy`,`08-classic-inkgold`,`10-classic-invert`,`13-form-ribbon`,`15-form-polyline`,`20-type-condensed`,`27-app-letterhead`,`28-app-footer`,`29-app-social`,`30-app-stamp`]);for(let r of e.variants){let e=r.group||`classic`,i=r.id.includes(`invert`)||r.id.includes(`social`)||r.id.includes(`night`),a=document.createElement(`article`);a.className=`card`,a.dataset.group=e;let o=n.has(r.id)?`<a class="bb-link" href="../../brandbooks/flow/${r.id}.html">Брендбук →</a>`:``;a.innerHTML=`
          <div class="frame${i?` dark`:``}">
            <img src="/logos/flow/${r.id}.svg" alt="${r.title}" />
          </div>
          <div class="meta">${r.id}</div>
          <strong>${r.title}</strong>
          <div class="use">${r.use}</div>
          ${o}
        `,t.appendChild(a)}var r=document.querySelectorAll(`[data-filter]`);r.forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.filter;r.forEach(t=>t.setAttribute(`aria-pressed`,String(t===e))),document.querySelectorAll(`.card`).forEach(e=>{e.hidden=t!==`all`&&e.dataset.group!==t}),document.getElementById(`list-title`).textContent=t===`all`?`Векторные варианты для выбора`:`Фильтр: ${e.textContent}`})});