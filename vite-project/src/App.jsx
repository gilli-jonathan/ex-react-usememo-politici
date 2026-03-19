import { useState, useEffect, useMemo, memo } from "react"

function App() {

  const [politicians, setPoliticians] = useState([])
  const [search, setSearch] = useState('')

  useEffect(() => {
    fetch('http://localhost:3333/politicians')
      .then(res => res.json())
      .then(data => setPoliticians(data))
      .catch(err => console.error(err));
  }, [])

  console.log(politicians);

  const filteredPoliticians = useMemo(() => {

    return politicians.filter(politician => {
      const isInName = politician.name.toLowerCase().includes(search.toLowerCase());
      const isInBio = politician.biography.toLowerCase().includes(search.toLowerCase());
      return isInName || isInBio;
    })
  }, [politicians, search])


  const PoliticiCard = memo(({ name, image, position, biography }) => {

    return (
      <div >
        <h3>{name}</h3>
        <div className="img-container">
          <img className="img" src={image} alt="" />
        </div>
        <h3>position {position}</h3>
        <p>{biography}</p>
        <hr />
      </div>
    )
  })




  return (
    <>
      <h1>elenco dei politici</h1>

      <input
        type="text"
        placeholder="metti il nome o biografia"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <section>{filteredPoliticians.map((p) => (

        <PoliticiCard key={p.id} {...p} />

      ))}
      </section>

    </>
  )
}

export default App
