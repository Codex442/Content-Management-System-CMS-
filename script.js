const DB = {
    posts: [
        { id: 1, title: 'Introduction to HTML5', status: 'Published', author: 'Yash' },
        { id: 2, title: 'Advanced CSS3 Techniques', status: 'Draft', author: 'Admin' },
        { id: 3, title: 'JavaScript DOM Guide', status: 'Published', author: 'Yash' }
    ],
    users: [
        { id: 1, name: 'Yash', user: 'admin', role: 'admin' },
        { id: 2, name: 'Alex', user: 'editor', role: 'editor' }
    ]
};

let currentUser = null;

function doLogin() {
    const user = document.getElementById('l-user').value.toLowerCase();
    const role = document.getElementById('l-role').value;
    
    if (user === "") {
        document.getElementById('login-err').textContent = "Please enter a username";
        return;
    }

    currentUser = { name: user.toUpperCase(), role: role };
    
    document.getElementById('login-screen').style.display = 'none';
    document.getElementById('app').style.display = 'block';
    
    // Update Sidebar
    document.getElementById('sidebar-name').textContent = currentUser.name;
    document.getElementById('sidebar-role').textContent = currentUser.role;
    document.getElementById('role-badge').textContent = currentUser.role;
    
    renderAll();
}

function doLogout() {
    location.reload();
}

function nav(screenId, btn) {
    // Switch active buttons
    document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    // Switch screens
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById('screen-' + screenId).classList.add('active');
    
    document.getElementById('page-title').textContent = screenId.charAt(0).toUpperCase() + screenId.slice(1);
}

function renderAll() {
    // Stats
    document.getElementById('d-posts').textContent = DB.posts.length;
    document.getElementById('d-users').textContent = DB.users.length;

    // Posts Table
    const postsTable = document.getElementById('posts-table');
    postsTable.innerHTML = DB.posts.map(p => `
        <tr>
            <td><strong>${p.title}</strong></td>
            <td>${p.status}</td>
            <td>${p.author}</td>
        </tr>
    `).join('');

    // Users Table
    const usersTable = document.getElementById('users-table');
    usersTable.innerHTML = DB.users.map(u => `
        <tr>
            <td>${u.name}</td>
            <td>${u.user}</td>
            <td>${u.role}</td>
        </tr>
    `).join('');

    // Activity Log
    const log = document.getElementById('activity-list');
    log.innerHTML = `<p style="padding: 20px; color: #6b7280;">${currentUser.name} logged in at ${new Date().toLocaleTimeString()}</p>`;
}