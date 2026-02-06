const checkInBtn = document.getElementById('check-in-btn');
const memberInput = document.getElementById('member-id');
const messageDisplay = document.getElementById('message');

checkInBtn.addEventListener('click', async () => {
    const idValue = memberInput.value;

    // 1. Client-side Validation (Immediate feedback)
    if (idValue.length !== 4) {
        messageDisplay.style.color = 'red';
        messageDisplay.innerText = "Error: ID must be 4 digits.";
        return;
    }

    // 2. The Fetch Request (Sending data to the backend)
    try {
        const response = await fetch('http://localhost:3000/checkin', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ memberId: idValue })
        });

        const data = await response.json();

        // 3. Handling the Server's Response
        if (response.ok) {
            messageDisplay.style.color = 'green';
            messageDisplay.innerText = data.message;
        } else {
            messageDisplay.style.color = 'orange';
            messageDisplay.innerText = data.message;
        }
    } catch (error) {
        console.error("Connection failed:", error);
        messageDisplay.innerText = "Server is offline!";
    }
});