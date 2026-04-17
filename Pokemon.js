const pokeContainer = document.getElementById("pokemon-container");

// fetch("https://pokeapi.co/api/v2/pokemon/")
//   .then((response) => response.json())
//   .then((data) => {
//     console.log(data);
//     const newDiv = document.createElement("div");
//     const pokeName = document.createElement("h3");
//     pokeName.textContent = data.name;

//     const pokeIMG = document.createElement("img");
//     pokeIMG.src = data.sprites.front_default;
//     pokeContainer.appendChild(pokeName);
//     pokeContainer.appendChild(pokeIMG);
//   });

// const fetchBtn = document.getElementById("findPokemon");

// fetchBtn.addEventListener("click", () => {
//   const inputPoke = document.getElementById("pokemonName");
//   const Name = inputname.value;
//   console.log(Name);
//   fetch(`https://pokeapi.co/api/v2/pokemon/${inputPoke.value}`)
//     .then((response) => response.json())
//     .then((data) => {
//       console.log(data);
//       const newDiv = document.createElement("div");
//       const pokeName = document.createElement("h3");
//       pokeName.textContent = data.name;

//       const pokeIMG = document.createElement("img");
//       pokeIMG.src = data.sprites.front_default;
//       pokeContainer.appendChild(pokeName);
//       pokeContainer.appendChild(pokeIMG);
//     });
// });

function fetchpokemon() {
  const radomId = Math.floor(Math.radom() * 151) + 2;
  const url = `https://pokeapi.co/api/v2/pokemon/${radomId}`;

  fetch(url).then(function (response) {
    console.log(response)
    if (!response.ok) throw new Error(`not ok 200`);
    return response.json();
  })
  .then(function(data){
    console.log(data);
    renderPokemon(data);
  })
  .catch(function(error){
    console.error('Error',error);
  });
}

function renderPokemon(pokemonData){
  const card = document.createElement('div');
  card.className = `w-[200px] h-[130px] relative`;

  const img = document.createElement('img');
  img.src = pokemonData.sprties.front_default;
  img.alt = pokemonData.name;
  img.className = 'top-[15px] right-[15px] w-[80px] h-[80px] absolute object-contain';


  const name =document.createElement('span');
  name.innerText = pokemonData.name;
  name.className = 'w-[]';


  card.appendChild(name);
  card.appendChild(img);
  container.appendChild(card);
}