document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registrationForm');
    const listContainer = document.getElementById('participantList');
    const countDisplay = document.getElementById('count');

    // State Management
    let participants = JSON.parse(localStorage.getItem('world_mission_data')) || [];

    const updateUI = () => {
        listContainer.innerHTML = '';
        countDisplay.textContent = participants.length;

        participants.forEach((item, index) => {
            const div = document.createElement('div');
            div.className = 'participant-item';
            div.innerHTML = `
                <div>
                    <h4 style="font-weight:600">${item.name}</h4>
                    <p style="font-size:0.8rem; color:#94a3b8">${item.type} | ${item.culture}</p>
                </div>
                <button class="del-btn" onclick="removeEntry(${index})">Remove</button>
            `;
            listContainer.appendChild(div);
        });
    };

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const phone = document.getElementById('phone').value;
        if (!/^\d+$/.test(phone)) {
            alert("Phone number must contain only digits.");
            return;
        }

        const entry = {
            name: document.getElementById('fullName').value,
            email: document.getElementById('email').value,
            phone: phone,
            type: document.getElementById('participationType').value,
            culture: document.getElementById('culture').value,
            gender: document.querySelector('input[name="gender"]:checked').value
        };

        participants.push(entry);
        localStorage.setItem('world_mission_data', JSON.stringify(participants));
        
        form.reset();
        updateUI();
        
        // Visual Feedback
        const btn = document.querySelector('.btn-primary');
        btn.textContent = "Registration Confirmed ✓";
        setTimeout(() => btn.textContent = "Finalize Registration", 2000);
    });

    window.removeEntry = (index) => {
        if(confirm("Are you sure you want to delete this registration?")) {
            participants.splice(index, 1);
            localStorage.setItem('world_mission_data', JSON.stringify(participants));
            updateUI();
        }
    };

    updateUI();
});