
const loadData = () =>{
    const url = 'https://openapi.programming-hero.com/api/levels/all'
    fetch (url)
        .then(res => res.json())
        .then(data => displayData(data.data));
}

const displayData = (data) =>{
    const level = document.getElementById('level-container')
    level.innerHTML = '';
    const newDiv = document.createElement('div')
    // newDiv.classList.add('flex','justify-center', 'items-center')
    data.forEach(lesson =>{
        newDiv.innerHTML += `
        <button id="lesson-btn-${lesson.level_no}" onclick="loadLevelWord(${lesson.level_no})"  class="btn btn-outline btn-primary lesson-btn">
                 <i class="fa-solid fa-book-open"></i> Lesson - ${lesson.level_no}
                  </button>
        `;
    })
    level.append(newDiv);
    
}



const removeActive=()=>{
    const btn = document.querySelectorAll('.lesson-btn')
    btn.forEach(btn => btn.classList.remove('active'));
}

const manageSpinner=(status)=>{
    const spinner = document.getElementById('spinner');
    if(status == true){
        spinner.classList.remove('hidden');
    }else{
        spinner.classList.add('hidden');
    }
    

}
// manageSpinner(true)

const loadLevelWord = (id) =>{
    manageSpinner(true);
    const url = `https://openapi.programming-hero.com/api/level/${id}`;
    fetch(url)
        .then(res => res.json())
        .then(data => {
            removeActive();
            const btn = document.getElementById(`lesson-btn-${id}`);
            btn.classList.add('active')
            loadLessonWord(data.data) ;
        });
    
}

const loadLessonWord =(data) =>{
  console.log(data);
  
    const wordContainer = document.getElementById('word-container');
    wordContainer.innerHTML = '';
    if(data.length == 0){
        wordContainer.innerHTML += `
         <div
        class="text-center  col-span-full rounded-xl py-10 space-y-6 font-bangla"
      >
        <img class="mx-auto" src="./assets/alert-error.png"/>
        <p class="text-xl font-medium text-gray-400">
          এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।
        </p>
        <h2 class="font-bold text-4xl">নেক্সট Lesson এ যান</h2>
      </div>`;
      manageSpinner(false);
      return;
    }
    
    data.forEach((word) => {
        const card = document.createElement('div');
        card.innerHTML += `
        <div
        class="bg-white rounded-xl shadow-sm text-center py-10 px-5 space-y-4"
      >
        <h2 class="font-bold text-2xl">${
          word.word ? word.word : "শব্দ পাওয়া যায়নি"
        }</h2>
        <p class="font-semibold">Meaning /Pronounciation</p>
        <div class="text-2xl font-medium font-bangla">${
          word.meaning ? word.meaning : `<span class='bg-red-500'>অর্থ পাওয়া যায়নি</span>`
        } / ${
      word.pronunciation ? word.pronunciation :`<span class='bg-red-500'>Pronounciation পাওয়া  যায়নি</span>`
    }"</div> 
        <div class="flex justify-between items-center">
          <button onclick="loadWordDetail(${
            word.id
          })" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]">
            <i class="fa-solid fa-circle-info"></i>
          </button>
          <button onclick="pronounceWord('${
            word.word
          }')" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]">
            <i class="fa-solid fa-volume-high"></i>
          </button>
        </div>
      </div>
        `;
        wordContainer.append(card);
        
    })
    manageSpinner(false);
    
}

const vocabularySearch =()=>{
  removeActive();
  const input = document.getElementById('input-search');
  const searchValue = input.value.trim().toLowerCase();
  console.log(searchValue);
 
  fetch("https://openapi.programming-hero.com/api/words/all")
    .then((res) => res.json())
    .then((data) => {
      const allWords = data.data;
      const filterWords = allWords.filter((word) =>     
        word.word.toLowerCase().includes(searchValue)
      );
      console.log(filterWords);
      
      loadLessonWord(filterWords)
    });
  
}



loadData();