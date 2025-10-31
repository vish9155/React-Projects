import { useEffect, useState } from "react"
import { Route, Routes } from "react-router";
import NavBar from "./NavBar";
import NewsApp from "./NewsListing";

export default function App()
{

  let [search,setsrch]=useState("Bihar");
  let [data,setdata]=useState(null);

 async function getdata()
  {
    let ApiKey=`6206d6057beb40f09e9aa3212889f8a2`
    let Url=`https://newsapi.org/v2/everything?q=`

    let response=await fetch(`${Url}${search}&apiKey=${ApiKey}`)
    console.log(response)
    let respdata=await response.json()
    console.log(respdata)
    console.log(respdata.articles)
    setdata(respdata.articles)
  }

  useEffect(()=>{
    getdata()
  },[])


  return(
    <>
    <Routes>
      <Route path="/" element={<NavBar search={search} getdata={getdata} setsrch={setsrch} />} />
    </Routes>
    <div className="app">
      <div className="title">Stay update for TrendyNews</div>
      <div className="btn">
        <button onClick={()=>{setsrch("Sports")}}>Sports</button>
        <button onClick={()=>{setsrch("fitness")}}>Fitness</button>
        <button onClick={()=>{setsrch("health")}}>Health</button>
        <button onClick={()=>{setsrch("South movie")}}>South movie</button>
        <button onClick={()=>{setsrch("Entertainment")}}>Entertainment</button>
      </div> 
    </div>
    {
      data?<NewsApp data={data} />:null
    }
    </>
  )
}