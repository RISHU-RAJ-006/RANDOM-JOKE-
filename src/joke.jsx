import { useEffect, useState } from "react";
import "./joker.css";

export default function Joker() {
  const url = "https://v2.jokeapi.dev/joke/Any?type=twopart&blacklistFlags=nsfw,religious,political,racist,sexist,explicit";


  let [joke,setjoke]=useState({});

  let getnewjoke = async () => {
    let response = await fetch(url);
    let jsonRes = await response.json();
    console.log(jsonRes);
    setjoke({
        setup:jsonRes.setup,
        delivery:jsonRes.delivery,
        de:jsonRes.category

    })
  };


  useEffect(()=>{
           async function get1joke() {
           let response = await fetch(url);
           let jsonRes = await response.json();
           console.log(jsonRes);
        setjoke({
        setup:jsonRes.setup,
        delivery:jsonRes.delivery,
        de:jsonRes.category

    })} 
    get1joke();
  },[])

  return (
    <div className="joker-page">
      <div className="joker-glow joker-glow--one" />
      <div className="joker-glow joker-glow--two" />

      <main className="joker-card">
        <div className="joker-card__eyebrow">
          <span className="joker-card__spark">✦</span>
          <span>Daily dose of laughs</span>
          <span className="joker-card__spark">✦</span>
        </div>

        <h1 className="joker-card__title">Joke Here</h1>

        <section className="joker-card__content" aria-live="polite">
          <p className="joker-card__setup">{joke.setup}</p>
          {joke.de && (
            <span className="joker-card__category">{joke.de}</span>
          )}
          <p className="joker-card__delivery">{joke.delivery}</p>
        </section>

        <button className="joker-card__button" onClick={getnewjoke}>
          <span>Get another joke</span>
          <span className="joker-card__button-icon" aria-hidden="true">↻</span>
        </button>
      </main>
    </div>
  );
}