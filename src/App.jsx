import { useState, useEffect} from 'react'
import './index.css'


function App() {

  const [namaBarang, setNamaBarang] = useState("")
  const [jumlah, setJumlah] = useState("")
  const [data, setData] = useState([])

  useEffect(() => {
  fetch("http://localhost:3000/barang")
  .then(res =>res.json())
  .then(result => setData(result))
  
},[])

const handleAdd = () => {
  if(!namaBarang || !jumlah) return

  const newData = {
    namaBarang,
    jumlah
  }
  fetch("http://localhost:3000/barang", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify(newData)
})
  .then(res => res.json())
  .then(result => {
    setData([...data, result])
    setNamaBarang("")
    setJumlah("")
  })
}

  return (
    <div className='flex justify-center items-center '>
      <div>
        <div className="text-center"><h1>inventory barang</h1></div>
        <div className=''>
        <label className='block'>Nama Barang</label>
        <input className='px-4 py-2 border border-gray-300 '
        value={namaBarang}
        onChange={(e) => setNamaBarang(e.target.value)}
          placeholder='nama_barang'/>
          <label className='block'>Jumlah Barang</label>
        <input className='px-4 py-2 border border-gray-300'
        value={jumlah}
        onChange={(e) => setJumlah(e.target.value)}
          placeholder='jumlah'/>
        <button className='border-solid border border-gray-300 hover:bg-gray-200 block'onClick={handleAdd}>tambah</button>
      </div>
      </div>
      <div className='flex flex-wrap'>
      <ul className='block'>
        {data.map(item => (
          <li key={item.id} className='block'>
            <p className=''>{item.namaBarang}</p>
            <p className=''>jumlah : {item.jumlah}</p>
          </li>
        ))}
      </ul>
      </div>
    </div>
  )
}

export default App
