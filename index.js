const projects=[
['Congress of Neurological Surgeons (CNS)','Medical association · Celerate / Enforme','#263f3b','Gutenberg / GoWP Blocks / CSS','Contributed to a large-scale WordPress migration: built responsive pages and reusable layouts, migrated and reviewed 75+ past president profiles, updated educational and podcast content, and performed link and responsive QA.','https://www.cns.org/'],
['Celerate','Agency website · Development environment','#344b5b','WordPress / Content implementation','Contributed to the What We Do section, implementing service-related content and layouts, applying review feedback and identifying a global paragraph spacing issue.','https://develop-celerate.wordpress.n4m.net/'],
['Genuine Morocco','Travel & hospitality · Celerate / Enforme','#72513a','WordPress / Content updates','Supported editorial content updates for a luxury travel website, including travel articles about New Year celebrations, Fes and the 2027 solar eclipse.','https://www.genuinemorocco.com/'],
['DRDA CPA','Professional services','#263c53','WordPress / Elementor','Built and updated pages, implemented a custom services menu and supported newsroom content migration for a CPA and advisory firm.','https://drdacpa.com/'],
['Pioneer Circuits','Manufacturing','#463d52','Elementor / Custom search','Contributed Elementor page builds, interface improvements and a custom search-related implementation for a PCB manufacturer.','https://www.pioneercircuits.com/'],
['VRIM Connect','Healthcare','#284a50','Elementor / ACF','Implemented designs using WordPress, Elementor, Astra and Advanced Custom Fields, with attention to dynamic content and visual consistency.','https://vrimconnect.com/home/'],
['Urology Specialist','Healthcare','#4d4134','Gutenberg / Kadence','Built a multi-page specialist website using Gutenberg, Kadence and custom code, organizing services, locations and contact flows.','https://lachicadeuro.com/'],
['American Made Grills','Ecommerce · Shift Agency','#493b32','Shopify / Catalog support','Supported product catalog review, comparing product variants, pricing and inventory across storefronts. Reviewed product information and identified missing catalog data.','https://americanmadegrills.com/'],
['Alfresco Grills','Ecommerce · Shift Agency','#38443a','Shopify / BOGOS / QA','Imported and updated grill products, configured a free-gift promotion with BOGOS, supported collection and homepage updates, and tested add-to-cart behavior.','https://alfrescobackyard.com/'],
['Render Zero','Creative agency','#393b43','HTML / CSS / JavaScript','Developed a creative agency website with vanilla front-end code and interface animations.','https://renderzero.com/']];
const projectImages=[
['cns.webp','Congress of Neurological Surgeons website'],
['celerate.webp','Celerate agency website'],
['genuine-morocco.webp','Genuine Morocco travel website'],
['drda.webp','DRDA CPA website'],
['pioneer.webp','Pioneer Circuits website'],
['vrim.webp','VRIM Connect healthcare website'],
['urology.webp','Urology Specialist website'],
['amg.webp','American Made Grills ecommerce website'],
['alfresco.webp','Alfresco Grills ecommerce website'],
['render-zero.webp','Render Zero creative agency website']
];
const root=document.querySelector('#projects');projects.forEach(([name,sector,color,stack,description,url],i)=>{const article=document.createElement('article');article.className='project';const cover=document.createElement('div');cover.className='cover';cover.style.setProperty('--cover',color);const small=document.createElement('small');small.textContent=`${String(i+2).padStart(2,"0")} / ${sector.toUpperCase()}`;const title=document.createElement('strong');title.textContent=name;cover.append(small,title);const img=document.createElement('img');img.src='./assets/'+projectImages[i][0];img.alt=projectImages[i][1];img.width=1920;img.height=1080;img.loading='lazy';img.decoding='async';img.addEventListener('load',()=>{cover.classList.add('has-image');cover.prepend(img)});const body=document.createElement('div');body.className='project-body';const tag=document.createElement('p');tag.className='eyebrow';tag.textContent=stack;const h=document.createElement('h3');h.textContent=name;const p=document.createElement('p');p.textContent=description;body.append(tag,h,p);if(url){const a=document.createElement('a');a.className='project-link';a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=name==='Celerate'?'View development site ↗':'Visit website ↗';body.append(a)}else{const note=document.createElement('p');note.className='note';note.textContent='Agency project · public link not provided';body.append(note)}article.append(cover,body);root.append(article)});
