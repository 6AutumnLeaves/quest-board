let activeQuests = 0;

let quests = [];

const form = document.querySelector("#quest-form");
const body = document.querySelector("body")
const questList = document.querySelector("#quest-list");
const activeQuestCount = document.querySelector("#active-quest-count")
form.addEventListener("submit", function(event) {
    event.preventDefault();
    activeQuests += 1;

    activeQuestCount.textContent = activeQuests;
    const questName = document.querySelector("#quest-name");
    const questDescription = document.querySelector("#quest-description");
    const questDifficulty = document.querySelector('input[name="quest-difficulty"]:checked');

    const questCard = document.createElement("div");
    

    questList.appendChild(questCard);
    questCard.classList.add("quest-card");
    
    const questTitle = document.createElement("h2");
    const questDescriptionForCard = document.createElement("p");
    const questDiffForCard = document.createElement("p");

    questCard.appendChild(questTitle);
    questCard.appendChild(questDescriptionForCard);
    questCard.appendChild(questDiffForCard);


    questTitle.textContent = questName.value;
    questDescriptionForCard.textContent = questDescription.value;
    questDiffForCard.textContent = questDifficulty.value;

    const questButtons = document.createElement("div");
    questButtons.classList.add("quest-buttons");

    const completeButton = document.createElement("button");
    const deleteButton = document.createElement("button");

    completeButton.type = "button";
    deleteButton.type = "button";

    questCard.appendChild(questButtons);

    questButtons.appendChild(completeButton);
    questButtons.appendChild(deleteButton);

    completeButton.textContent = "Complete"
    deleteButton.textContent = "Delete"
    
   

    completeButton.addEventListener("click", function() {
        questCard.classList.toggle("completed");
        if(questCard.classList.contains("completed")) {
            activeQuests -= 1;
            activeQuestCount.textContent = activeQuests;
        } else {
            activeQuests += 1;
            activeQuestCount.textContent = activeQuests;
        }
    })

    deleteButton.addEventListener("click", function() {
        if(!questCard.classList.contains("completed")) {
            activeQuests -= 1;
            activeQuestCount.textContent = activeQuests;
        }
        questCard.remove();
    })

    questTitle.textContent = ""
    questDescriptionForCard.textContent = ""
    questDiffForCard.textContent = ""
})