import { useEffect, useState } from "react";



const App = () =>{
  const[record,setrecord] = useState([])

  useEffect(()=>{
    fetchrecord();

  },[]);

  const fetchrecord = async()=>{
    try{
    const response = await fetch ('https://picsum.photos/v2/list');
    if(!response.ok){
      throw new Error('response error');
    }
    const result = await response.json();
    setrecord(result);
  }catch(error){
    console.log(error.message);
  }
};
return(
  <div>
    {record.map(item =>(
       <div key={item.id}>
          <img
            src={item.download_url}
            alt={`photo by ${item.author}`}
          />
          <h3>Photo by {item.author}</h3>
        </div>
    ))}
  </div>
);
};


export default App;