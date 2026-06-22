fetch("https://pokeapi.co/api/v2/pokemon/pikachu")
  .then(res => console.log(res))
  .catch(error => console.error(error));