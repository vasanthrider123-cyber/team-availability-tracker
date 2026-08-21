async function loadMembers() {
  try {
    const res = await fetch('/api/members');
    const members = await res.json();
    document.getElementById('members').innerHTML = members.map(m => `
      <div class="member">
        <div class="member-info">
          <h3>${m.name}</h3>
          <span class="status ${m.status}">${m.status}</span>
        </div>
        <div class="buttons">
          <button class="btn-available" onclick="updateStatus(${m.id}, 'Available')">Available</button>
          <button class="btn-busy" onclick="updateStatus(${m.id}, 'Busy')">Busy</button>
          <button class="btn-away" onclick="updateStatus(${m.id}, 'Away')">Away</button>
        </div>
      </div>
    `).join('');
  } catch(err) {
    console.log(err);
  }
}

async function updateStatus(id, status) {
  await fetch(`/api/members/${id}`, {
    method: 'PUT',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({status})
  });
  loadMembers(); // refresh immediately
}

// Load on start + auto refresh every 5 seconds for "live" updates
loadMembers();
setInterval(loadMembers, 5000);