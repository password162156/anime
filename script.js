let db = JSON.parse(localStorage.getItem('zenithStore')) || [];
let isAdmin = false;

function render(data = db) {
    const grid = document.getElementById('mainGrid');
    grid.innerHTML = '';
    data.forEach((anime) => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${anime.img}" onerror="this.src='https://via.placeholder.com/200x300?text=Rasm+Xato'">
            <h4>${anime.title}</h4>
        `;
        card.onclick = () => openPlayer(anime);
        grid.appendChild(card);
    });
    document.getElementById('adminBtn').classList.toggle('hidden', !isAdmin);
}

function openPlayer(anime) {
    document.getElementById('homeView').classList.add('hidden');
    document.getElementById('playerView').classList.remove('hidden');
    document.getElementById('currentTitle').innerText = anime.title;
    
    const list = document.getElementById('epList');
    list.innerHTML = '';
    
    anime.episodes.forEach((id, i) => {
        const btn = document.createElement('button');
        btn.className = 'ep-btn';
        btn.innerText = `${i + 1}-qism`;
        btn.onclick = () => {
            document.querySelectorAll('.ep-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            // ID dan foydalanamiz
            document.getElementById('mainIframe').src = `https://www.youtube.com/embed/${id.trim()}`;
        };
        list.appendChild(btn);
    });
    
    if(anime.episodes.length > 0) list.firstChild.click();
}

document.getElementById('authBtn').onclick = () => {
    const p = prompt("Admin paroli:");
    if(p === "777") { // Parol: 777
        isAdmin = true;
        render();
    }
};

document.getElementById('adminBtn').onclick = () => document.getElementById('adminModal').classList.remove('hidden');
document.getElementById('cancelBtn').onclick = () => document.getElementById('adminModal').classList.add('hidden');

document.getElementById('saveBtn').onclick = () => {
    const title = document.getElementById('addTitle').value;
    const img = document.getElementById('addImg').value;
    const eps = document.getElementById('addEps').value.split('\n').filter(l => l.trim() !== "");

    if(title && img && eps.length > 0) {
        db.push({ title, img, episodes: eps });
        localStorage.setItem('zenithStore', JSON.stringify(db));
        render();
        document.getElementById('adminModal').classList.add('hidden');
        alert("Saqlandi!");
    }
};

document.getElementById('goBack').onclick = () => {
    document.getElementById('homeView').classList.remove('hidden');
    document.getElementById('playerView').classList.add('hidden');
    document.getElementById('mainIframe').src = '';
};

render();