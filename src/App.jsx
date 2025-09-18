
import { Suspense } from 'react';
import './App.css'
import Countries from './components/Countries/Countries'

function App() {

    const countriesFetch = async () =>{
      const res = await fetch('https://openapi.programming-hero.com/api/all');
      return res.json();
    }

    const  countriesPromise = countriesFetch();
    return (
    <>
      
        <Suspense fallback={<h3>Loading</h3>}>
          <Countries countriesPromise={countriesPromise}/>
        </Suspense>
    </>
  )
}

export default App
