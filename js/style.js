const loadLevel = () => {
  fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res) => res.json())
    .then((data) => displayLevel(data.data));
};

const loadWord = (id) => {
  const url = `https://openapi.programming-hero.com/api/level/${id}`;
  fetch(url)
    .then((res) => res.json())
    .then((data) => displayWord(data.data));
};

const displayWord = (words) => {
  const wordContainer = document.getElementById("word-container");
  wordContainer.innerHTML = "";
  words.forEach((word) => {
    console.log(word);
    const wordCard = document.createElement("div");
    wordCard.innerHTML = `
<div class="word-card bg-white p-5 rounded-lg">
      <div class="space-y-2">
        <h1 class="font-bold text-2xl">${word.word}</h1>
      <p> meaning / pronunciation </p>
      <h2 class="font-bold text-lg">"${word.meaning} / ${word.pronunciation}"</h2></div>
      <div class="flex justify-between items-center mt-5">
   <button class="btn bg-[#1A91FF10] rounded-lg hover:bg-[#1A91FF80]">
<i class="fa-solid fa-circle-info"></i>
   </button>
   <button class="btn bg-[#1A91FF10] rounded-lg hover:bg-[#1A91FF80]">
<i class="fa-solid fa-volume-high"></i>
   </button>
</div>
          </div>
    `;
    wordContainer.appendChild(wordCard);
  });
};

const displayLevel = (levels) => {
  const levelContainer = document.getElementById("level-container");
  levelContainer.innerHTML = "";
  for (const level of levels) {
    console.log(level);
    const div = document.createElement("div");
    div.innerHTML = `
     <div class="">
     <button onclick="loadWord(${level.level_no})" class="btn btn-outline btn-primary"
                  ><i class="fa-solid fa-book-open"></i>Lesson - ${level.level_no} </button>
     </div>
    `;
    levelContainer.appendChild(div);
  }
};

loadLevel();
