// Jay WORLD website directory. Add or edit websites in this array.
const websites = [
  {name:"Amazon India",category:"Shopping",description:"Shop electronics, fashion, home essentials and more.",url:"https://www.amazon.in/",initials:"a",popular:true},
  {name:"Flipkart",category:"Shopping",description:"Explore mobiles, appliances, fashion and daily deals.",url:"https://www.flipkart.com/",initials:"F",popular:true},
  {name:"Meesho",category:"Shopping",description:"Discover fashion, home and lifestyle products.",url:"https://www.meesho.com/",initials:"M"},
  {name:"Myntra",category:"Shopping",description:"Fashion, footwear and accessories from popular brands.",url:"https://www.myntra.com/",initials:"My",popular:true},
  {name:"AJIO",category:"Shopping",description:"Explore fashion, beauty and lifestyle collections.",url:"https://www.ajio.com/",initials:"AJ"},
  {name:"Nykaa",category:"Shopping",description:"Beauty, skincare, makeup and wellness shopping.",url:"https://www.nykaa.com/",initials:"N"},
  {name:"ChatGPT",category:"AI Tools",description:"Ask questions, write, learn and brainstorm with AI.",url:"https://chatgpt.com/",initials:"GPT",popular:true},
  {name:"Google Gemini",category:"AI Tools",description:"Google's AI assistant for ideas, learning and creation.",url:"https://gemini.google.com/",initials:"G",popular:true},
  {name:"Claude",category:"AI Tools",description:"AI assistant for writing, analysis and problem-solving.",url:"https://claude.ai/",initials:"C",popular:true},
  {name:"Perplexity",category:"AI Tools",description:"AI-powered answer engine for exploring information.",url:"https://www.perplexity.ai/",initials:"P",popular:true},
  {name:"Microsoft Copilot",category:"AI Tools",description:"AI assistant for questions, ideas and productivity.",url:"https://copilot.microsoft.com/",initials:"Co"},
  {name:"DeepSeek",category:"AI Tools",description:"Explore AI chat and reasoning capabilities.",url:"https://www.deepseek.com/",initials:"D"},
  {name:"Canva",category:"Design",description:"Create presentations, posters, social posts and more.",url:"https://www.canva.com/",initials:"Ca",popular:true},
  {name:"Figma",category:"Design",description:"Collaborative interface design and prototyping.",url:"https://www.figma.com/",initials:"Fi"},
  {name:"Photopea",category:"Design",description:"Browser-based image editor for creative projects.",url:"https://www.photopea.com/",initials:"Ph"},
  {name:"GitHub",category:"Developer",description:"Host code, collaborate and explore open-source projects.",url:"https://github.com/",initials:"GH",popular:true},
  {name:"Replit",category:"Developer",description:"Build and run coding projects in your browser.",url:"https://replit.com/",initials:"R"},
  {name:"CodePen",category:"Developer",description:"Experiment with front-end code and share demos.",url:"https://codepen.io/",initials:"CP"},
  {name:"Stack Overflow",category:"Developer",description:"Find answers to programming questions.",url:"https://stackoverflow.com/",initials:"SO",popular:true},
  {name:"freeCodeCamp",category:"Education",description:"Learn programming through free interactive lessons.",url:"https://www.freecodecamp.org/",initials:"fC"},
  {name:"Khan Academy",category:"Education",description:"Free lessons and practice across many subjects.",url:"https://www.khanacademy.org/",initials:"KA",popular:true},
  {name:"Coursera",category:"Education",description:"Online courses and professional learning.",url:"https://www.coursera.org/",initials:"Co"},
  {name:"Wikipedia",category:"Education",description:"Explore a free online encyclopedia.",url:"https://www.wikipedia.org/",initials:"W"},
  {name:"YouTube",category:"Entertainment",description:"Watch videos, tutorials, music and creator content.",url:"https://www.youtube.com/",initials:"▶",popular:true},
  {name:"Spotify",category:"Entertainment",description:"Listen to music, podcasts and audio.",url:"https://open.spotify.com/",initials:"S"},
  {name:"IMDb",category:"Entertainment",description:"Explore movies, series, cast and entertainment information.",url:"https://www.imdb.com/",initials:"IMDb"},
  {name:"iLovePDF",category:"PDF & Files",description:"Use online tools to work with PDF documents.",url:"https://www.ilovepdf.com/",initials:"PDF",popular:true},
  {name:"Smallpdf",category:"PDF & Files",description:"Convert, compress and edit PDF files online.",url:"https://smallpdf.com/",initials:"S"},
  {name:"CloudConvert",category:"PDF & Files",description:"Convert many file formats online.",url:"https://cloudconvert.com/",initials:"CC"},
  {name:"Google Drive",category:"Productivity",description:"Store, organise and share files online.",url:"https://drive.google.com/",initials:"Dr",popular:true},
  {name:"Notion",category:"Productivity",description:"Organise notes, projects and knowledge in one workspace.",url:"https://www.notion.so/",initials:"N"},
  {name:"Trello",category:"Productivity",description:"Organise tasks and projects with boards.",url:"https://trello.com/",initials:"T"},
  {name:"MakeMyTrip",category:"Travel",description:"Explore flights, hotels, holidays and travel services.",url:"https://www.makemytrip.com/",initials:"MM"},
  {name:"Booking.com",category:"Travel",description:"Search accommodation and travel stays.",url:"https://www.booking.com/",initials:"B"},
  {name:"Google Maps",category:"Travel",description:"Find places, directions and local businesses.",url:"https://maps.google.com/",initials:"Maps"}
];

const categoryMeta = {
  "Shopping":{icon:"🛍️",desc:"Stores and marketplaces"},
  "AI Tools":{icon:"✦",desc:"Artificial intelligence"},
  "Developer":{icon:"⌘",desc:"Code and build"},
  "Education":{icon:"🎓",desc:"Learn something new"},
  "Design":{icon:"✎",desc:"Create and design"},
  "Entertainment":{icon:"▶",desc:"Watch and listen"},
  "PDF & Files":{icon:"▤",desc:"Document tools"},
  "Productivity":{icon:"▦",desc:"Work smarter"},
  "Travel":{icon:"✈",desc:"Explore the world"}
};

const $ = (selector) => document.querySelector(selector);
const siteGrid = $("#siteGrid");
const searchInput = $("#searchInput");
let selectedCategory = "All";
let selectedFilter = "all";
let searchTerm = "";
let favorites = JSON.parse(localStorage.getItem("jayworld-favorites") || "[]");

function renderCategories(){
  const categories = Object.keys(categoryMeta);
  $("#categoryGrid").innerHTML = categories.map(category => `
    <button class="category-card ${selectedCategory===category?"selected":""}" data-category="${category}">
      <span class="category-arrow">↗</span>
      <span class="category-icon">${categoryMeta[category].icon}</span>
      <strong>${category}</strong>
      <small>${categoryMeta[category].desc}</small>
    </button>`).join("");
  $("#categoryGrid").querySelectorAll("[data-category]").forEach(button => {
    button.addEventListener("click", () => {
      selectedCategory = selectedCategory === button.dataset.category ? "All" : button.dataset.category;
      renderCategories(); renderSites();
      $("#popular").scrollIntoView({behavior:"smooth",block:"start"});
    });
  });
}

function renderSites(){
  const filtered = websites.filter(site => {
    const matchesCategory = selectedCategory==="All" || site.category===selectedCategory;
    const matchesSearch = `${site.name} ${site.category} ${site.description}`.toLowerCase().includes(searchTerm);
    const matchesFilter = selectedFilter==="all" || (selectedFilter==="popular" && site.popular) || (selectedFilter==="favorites" && favorites.includes(site.name));
    return matchesCategory && matchesSearch && matchesFilter;
  });
  $("#resultsTitle").textContent = searchTerm ? "Search results" : selectedFilter==="favorites" ? "Your favourites" : selectedCategory==="All" ? "Popular websites" : selectedCategory;
  $("#resultsSubtitle").textContent = `${filtered.length} website${filtered.length===1?"":"s"} to explore.`;
  $("#activeCategoryLabel").textContent = selectedCategory==="All" ? "All categories" : selectedCategory;
  $("#favCount").textContent = favorites.length;
  siteGrid.innerHTML = filtered.map(site => `
    <article class="site-card">
      <div class="site-logo">${escapeHTML(site.initials)}</div>
      <div class="site-info">
        <div class="site-top"><span class="site-name">${escapeHTML(site.name)}</span><button class="favorite-button ${favorites.includes(site.name)?"saved":""}" data-favorite="${escapeHTML(site.name)}" aria-label="Toggle favourite">${favorites.includes(site.name)?"★":"☆"}</button></div>
        <div class="site-category">${escapeHTML(site.category)}</div>
        <p class="site-description">${escapeHTML(site.description)}</p>
        <div class="site-actions"><a class="visit-link" href="${escapeHTML(site.url)}" target="_blank" rel="noopener noreferrer">Visit website <span>↗</span></a></div>
      </div>
    </article>`).join("");
  $("#emptyState").hidden = filtered.length !== 0;
  siteGrid.hidden = filtered.length === 0;
  siteGrid.querySelectorAll("[data-favorite]").forEach(button => button.addEventListener("click", () => {
    const name = button.dataset.favorite;
    favorites = favorites.includes(name) ? favorites.filter(item=>item!==name) : [...favorites,name];
    localStorage.setItem("jayworld-favorites",JSON.stringify(favorites));
    renderSites();
  }));
}

function escapeHTML(value){
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}

searchInput.addEventListener("input", event => { searchTerm=event.target.value.trim().toLowerCase(); renderSites(); });
document.querySelectorAll("[data-filter]").forEach(button => button.addEventListener("click", () => {
  selectedFilter=button.dataset.filter;
  document.querySelectorAll("[data-filter]").forEach(item=>item.classList.toggle("active",item===button));
  renderSites();
}));
$("#clearFilters").addEventListener("click", () => {
  selectedCategory="All"; selectedFilter="all"; searchTerm=""; searchInput.value="";
  document.querySelectorAll("[data-filter]").forEach(item=>item.classList.toggle("active",item.dataset.filter==="all"));
  renderCategories(); renderSites();
});
$("#resetSearch").addEventListener("click", () => $("#clearFilters").click());
$("#themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("light");
  localStorage.setItem("jayworld-theme",document.body.classList.contains("light")?"light":"dark");
});
if(localStorage.getItem("jayworld-theme")==="light") document.body.classList.add("light");
$("#siteCount").textContent=websites.length+"+";
$("#categoryCount").textContent=Object.keys(categoryMeta).length;
$("#year").textContent=new Date().getFullYear();
renderCategories();
renderSites();
