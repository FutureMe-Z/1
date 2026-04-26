const commentsContainer = document.getElementById("commentsContainer");
const viewMoreBtn = document.getElementById("viewMoreBtn");
const form = document.getElementById("messageForm");
const savedMessageBox = document.getElementById("savedMessageBox");

let visibleCount = 9;

const avatars = [
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80",
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
    "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=300&q=80",
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80",
    "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=300&q=80",
    "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80",
    "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80",
    "https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=300&q=80",
    "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80"
];

const names = [
    "Lina", "Adam", "Sara", "Omar", "Mariam", "Youssef", "Nour", "Karim", "Aya",
    "Hassan", "Salma", "Yara", "Rayan", "Imane", "Samir", "Leila", "Zakaria", "Dina"
];

const messages = [
    "Dear future me, keep believing in yourself.",
    "Every small effort today will help tomorrow.",
    "Do not compare your journey to others.",
    "Study hard and stay patient.",
    "Mistakes are lessons that help you grow.",
    "One day you will thank yourself for not giving up.",
    "Be proud of your progress.",
    "Stay focused on your dreams.",
    "Your future depends on what you do today.",
    "Keep learning and improving.",
    "You are stronger than you think.",
    "Believe in your goals.",
    "Continue because it matters.",
    "Future me, I hope you are proud.",
    "Confidence grows when you keep trying.",
    "Hard days create strong people.",
    "Be kind to yourself.",
    "Your effort will never be wasted."
];

let fakeComments = [];

for (let i = 0; i < 100; i++) {
    fakeComments.push({
        name: names[i % names.length],
        age: 15 + (i % 4),
        text: messages[i % messages.length],
        avatar: avatars[i % avatars.length],
        likes: Math.floor(Math.random() * 50) + 1,
        mood: ["Motivated 🚀", "Hopeful 🌈", "Focused 🎯", "Dreaming ✨"][i % 4]
    });
}

function createCommentCard(comment) {
    const card = document.createElement("div");
    card.classList.add("comment");

    card.innerHTML = `
        <img src="${comment.avatar}" alt="Student avatar">
        <h3>${comment.name}, ${comment.age}</h3>
        <p class="mood">${comment.mood}</p>
        <p>${comment.text}</p>
        <button class="like-btn" onclick="likeComment(this)">❤️ <span>${comment.likes}</span></button>
    `;

    return card;
}

function displayFakeComments() {
    commentsContainer.innerHTML = "";

    for (let i = 0; i < visibleCount; i++) {
        commentsContainer.appendChild(createCommentCard(fakeComments[i]));
    }

    if (visibleCount >= fakeComments.length) {
        viewMoreBtn.style.display = "none";
    }
}

viewMoreBtn.addEventListener("click", function() {
    visibleCount += 9;
    displayFakeComments();
});

function likeComment(button) {
    const span = button.querySelector("span");
    let count = Number(span.innerText);

    if (button.classList.contains("liked")) {
        count--;
        button.classList.remove("liked");
    } else {
        count++;
        button.classList.add("liked");
    }

    span.innerText = count;
}

/* USER MESSAGE + IMAGE + LOCAL STORAGE */
function getSavedMessages() {
    return JSON.parse(localStorage.getItem("futureMessages")) || [];
}

function saveMessages(messages) {
    localStorage.setItem("futureMessages", JSON.stringify(messages));
}

function displaySavedMessages() {
    savedMessageBox.innerHTML = "";

    const savedMessages = getSavedMessages();

    savedMessages.forEach(message => {
        savedMessageBox.appendChild(createCommentCard(message));
    });
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const imageFile = document.getElementById("imageInput").files[0];
    const name = document.getElementById("nameInput").value;
    const age = document.getElementById("ageInput").value;
    const mood = document.getElementById("moodInput").value;
    const message = document.getElementById("messageInput").value;

    const reader = new FileReader();

    reader.onload = function() {
        const newMessage = {
            name: name,
            age: age,
            mood: mood,
            text: message,
            avatar: reader.result,
            likes: 0
        };

        const savedMessages = getSavedMessages();
        savedMessages.unshift(newMessage);
        saveMessages(savedMessages);

        displaySavedMessages();
        form.reset();
    };

    reader.readAsDataURL(imageFile);
});

displayFakeComments();
displaySavedMessages();