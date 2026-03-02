const adoptForm = document.getElementById("adoptForm");
const petNameInput = document.getElementById("petNameInput");
const animalTypeSelect = document.getElementById("animalTypeSelect");
const randomNameBtn = document.getElementById("randomNameBtn");
const petsContainer = document.getElementById("petsContainer");
const activityLog = document.getElementById("activityLog");

const pets = [];

const images = {
    mametchi: "images/mametchi.png",
    kuchipatchi: "images/kuchipatchi.png",
    mimitchi: "images/mimitchi.png",
    tamatchi: "images/tamatchi.png"
};

function log(message) {
    const li = document.createElement("li");
    li.textContent = message;
    activityLog.prepend(li);
}

function clamp(value) {
    return Math.max(0, Math.min(100, value));
}

class Pet {
    constructor(name, animalType) {
        this.name = name;
        this.animalType = animalType;
        this.energy = 50;
        this.fullness = 50;
        this.happiness = 50;
    }
    nap() {
        this.energy += 40;
        this.happiness -= 10;
        this.fullness -= 10;
        this.limitStats();
    }
    play() {
        this.happiness += 30;
        this.fullness -= 10;
        this.energy -= 10;
        this.limitStats();
    }
    eat() {
        this.fullness += 30;
        this.happiness += 5;
        this.energy -= 15;
        this.limitStats();
    }
    limitStats() {
        this.energy = clamp(this.energy);
        this.fullness = clamp(this.fullness);
        this.happiness = clamp(this.happiness);
    }
}

function createPetHTML(pet, index) {
    return `
        <div class="pet-card">
            <h3>${pet.name}</h3>
            <p>Type: ${pet.animalType}</p>
            <img src="${images[pet.animalType]}" alt="${pet.animalType}" class="pet-img">
            <p>Energy</p>
            <progress value="${pet.energy}" max="100"></progress>
            <p>Fullness</p>
            <progress value="${pet.fullness}" max="100"></progress>
            <p>Happiness</p>
            <progress value="${pet.happiness}" max="100"></progress>
            <div class="pet-actions">
                <button type="button" class="nap-btn" data-index="${index}">Nap</button>
                <button type="button" class="play-btn" data-index="${index}">Play</button>
                <button type="button" class="eat-btn" data-index="${index}">Eat</button>
            </div>
        </div>
    `;
}

function renderPets() {
    petsContainer.innerHTML = "";
    for (let i = 0; i < pets.length; i++) {
        petsContainer.innerHTML += createPetHTML(pets[i], i);
    }
}

function handleAdopt(event) {
    event.preventDefault();

    const name = petNameInput.value.trim();
    const animalType = animalTypeSelect.value;

    const newPet = new Pet(name, animalType);
    pets.push(newPet);
    log(`You adopted ${newPet.name}!`);

    renderPets();
    adoptForm.reset();
}

async function handleRandomName() {
    try {
        const response = await fetch("https://randomuser.me/api");
        if (!response.ok) throw new Error("API error");

        const data = await response.json();
        const firstName = data.results[0].name.first;

        petNameInput.value = firstName;
        log(`Random name: ${firstName}`);
    } catch {
        log("Couldn't get random name. Try again.");
    }
}

function handlePetAction(event) {
    const index = event.target.dataset.index;
    if (index === undefined) return;

    const pet = pets[index];
    if (!pet) return;

    if (event.target.classList.contains("nap-btn")) { pet.nap(); log(`You took a nap with ${pet.name}!`); }
    if (event.target.classList.contains("play-btn")) { pet.play(); log(`You played with ${pet.name}!`); }
    if (event.target.classList.contains("eat-btn")) { pet.eat(); log(`You fed ${pet.name}!`); }

    renderPets();
}

adoptForm.addEventListener("submit", handleAdopt);
randomNameBtn.addEventListener("click", handleRandomName);
petsContainer.addEventListener("click", handlePetAction);

renderPets();