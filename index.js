fetch('https://pokeapi.co/api/v2/pokemon')
  .then((response) => response.json())
  .then((data) => {
    const pokemons = data.results
    let currentIndex = 0

    function showPokemon(index) {
      const pokemon = pokemons[index]
      console.log(pokemon.url)

      document.getElementById('pokemon-name').innerText = pokemon.name
      fetch(pokemon.url)
        .then((response) => response.json())
        .then((data) => {
          pokemondata = data.forms[0].url
          fetch(pokemondata)
            .then((response) => response.json())
            .then((data) => {
              image = data.sprites.front_default
              document.getElementById('pokemon-image').src = image
            })
        })
    }

    document.getElementById('next-button').addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % pokemons.length
      showPokemon(currentIndex)
    })
    document.getElementById('prev-button').addEventListener('click', () => {
      currentIndex = (currentIndex - 1 + pokemons.length) % pokemons.length
      showPokemon(currentIndex)
    })
    showPokemon(currentIndex)
  })
  .catch((error) => console.error('Error:', error))
