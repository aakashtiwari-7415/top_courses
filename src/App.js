
import Navbar from "./component/Navbar";
import Filter from "./component/Filter";
import {apiUrl , filterData} from "./data"
import Cards from "./component/Cards";
import Spiner from "./component/Spiner";
import { useEffect, useState } from "react";


const App = () =>{
  const [courses , setCourses] = useState({});
  const [looding , setLooding] = useState(false);
  const [categary , setCategary] = useState(filterData[0].title);

  async function fetchData(){
    setLooding(true);
    try{
      let response = await fetch(apiUrl);
      let output = await response.json();

      setCourses(output.data);
    }
    catch(error){
      console.log("error aawat ba");
    }
    setLooding(false);
  }

  useEffect(()=>{
    fetchData();
    console.log(courses); 
    console.log(categary);
  },[])

  return(
    <div className="min-h-screen flex flex-col bg-bgDark2">
        <Navbar/>

        <Filter filterData={filterData}
        categary={categary}
        setCategary={setCategary} ></Filter>

        <div>
          {
            looding? (<Spiner></Spiner>): (<Cards courses={courses} categary={categary}></Cards>)
          }
        </div>
       
    </div>
  );
}

export default App