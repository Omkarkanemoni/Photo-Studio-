import React, { useState,useEffect } from 'react'
import axios from 'axios'
import './app.css'

const App = () => {

  const[images,setImages]=useState([]);
  const[loading,setLoading]=useState(true);

  const fetchImages=async ()=>{
    try{
      const response= await axios.get("https://picsum.photos/v2/list?page=2&limit=50")
      setImages(response.data);
      setLoading(false);
    }
    catch(error){
      console.log(error);
    }
  };

  useEffect(()=>{
    fetchImages();
  },[]);

  return (
    <div className="app">
      <h1>Image Gallery</h1>
      {loading?(<p className='loading'>Loading....</p>):(
        <div className='gallery'>
         {images.map((img)=>(
          <div className='card' key={img.id}>
            <img src={img.download_url} alt="images"/>
            <p>{img.author}</p>
          </div>
        ))} 
        </div>
      )}

    </div>
  )
}

export default App