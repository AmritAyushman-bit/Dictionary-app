const search=document.querySelector(".searchbar");
const result=document.querySelector(".result");
const btn=document.querySelector("button");

const ans=async ()=>{
  try{
   const responce= await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${search.value}`);
   const data=await responce.json();
    search.value="";
    result.innerHTML=`<h2 class="text">Word:${data[0].word}</h2>
    <h2 class="text">Speech:${data[0].meanings[0].partOfSpeech}</h2>
    <h2 class="text">Example:${data[0].meanings[0].definitions[0].definition}</h2>
     <h2 class="text">Antonyms:${data[0].meanings[0].antonyms[0]}</h2>`;
     result.innerHTML+=`<a href=${data[0].sourceUrls}"target"="_blank">Read More</a>`;
     
}
catch(error){
  result.innerHTML=`<h2 class="cannot">🚫Sorry I Can't Find Data</h2>`;
};
}


  btn.addEventListener("click",()=>{
    result.style.display="block";
    setTimeout(()=>{
      result.style.display="none";
    },10000)
ans();
});
