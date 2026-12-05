hiimport React, {useState} from 'react';
import {createRoot} from 'react-dom/client';
import './style.css';

const nicknames = ['جانی G','بیگم صاحبہ','میرا بچہ','میری جان','میری شہزادی','Darling'];
const questions = [
  {q:'What is my favorite thing about our friendship?', opts:['Our endless conversations','Our silly jokes','The way we understand each other','All of these'], a:3},
  {q:'What should we never run out of?', opts:['Cute pictures','Late-night talks','Memories together','All of these'], a:3},
  {q:'If I am having a bad day, what do I need most?', opts:['A little hug','Your time','A reason to laugh','All of these'], a:3},
  {q:'Who is the cutest bestie in the whole world?', opts:['A random person','Abeeha, obviously','A sleepy cat','No idea'], a:1},
  {q:'What is our friendship made of?', opts:['Trust and care','Laughter and madness','Love and loyalty','All of these'], a:3},
  {q:'What do I call you with love?', opts:['جانی G','میری شہزادی','میری جان','All of these (and more!)'], a:3},
  {q:'Do you promise to keep making beautiful memories with me?', opts:['Yes, always','Maybe','Only on weekends','No'], a:0},
  {q:'How much do you love me?', opts:['A little','A lot','More than words can say','Infinity times infinity'], a:3},
  {q:'Do you know our Nikkah date?', opts:['14 February 2026','20 April 2026','22 November 2022','1 January 2027'], a:1},
  {q:'Will you stay my special person and bestie?', opts:['Yes, forever','Of course!','Promise','All three!'], a:3}
];
const dateOptions=['14 February 2022','22 November 2022','01 January 2023','05 May 2022'];
function App(){
 const [page,setPage]=useState(0),[answers,setAnswers]=useState({}),[wrong,setWrong]=useState(false),[score,setScore]=useState(0),[blown,setBlown]=useState(false);
 const chooseDate=(v)=>{if(v==='22 November 2022'){setWrong(false);setPage(2)}else setWrong(true)};
 const choose=(i,v)=>setAnswers(p=>({...p,[i]:v}));
 const nextQuiz=(i)=>{if(answers[i]===undefined){setWrong(true);return}setWrong(false);setPage(p=>p+1)};
 const finish=()=>{let s=questions.reduce((n,q,i)=>n+(answers[i]===q.a?1:0),0);setScore(s);setPage(9)};
 const progress=page>=2&&page<=7?page-1:page===8?7:0;
 const nav=(p)=>{setWrong(false);setPage(p)};
 return <main className="app">
  <div className="ambient a1"/><div className="ambient a2"/><div className="sparkle s1">✦</div><div className="sparkle s2">♡</div>
  <header><div className="brand">♡ A LITTLE SURPRISE ♡</div><div className="top-note">Made with lots of love for Abeeha</div></header>
  <section className="shell">
   {page===0&&<div className="center welcome">
    <div className="orb">♡</div><p className="eyebrow">A SPECIAL DAY • A SPECIAL GIRL</p><h1>Hey, Abeeha!<br/><em>This little world is yours.</em></h1>
    <p className="lead">A tiny birthday adventure filled with memories, smiles, and a whole lot of love. But first… let’s see how well you know us!</p>
    <div className="floating-hearts">♡　✧　♡　✧　♡</div><button onClick={()=>nav(1)}>Open your surprise <span>→</span></button><p className="tiny">10 little questions • 1 very special bestie</p>
   </div>}
   {page===1&&<div className="center">
    <p className="eyebrow">PAGE 02 / THE SECRET CHECK</p><h1>When did our friendship <em>officially begin?</em></h1><p className="lead">Choose the right date to unlock your birthday surprise.</p>
    <div className="options date-options">{dateOptions.map(v=><button className="option" key={v} onClick={()=>chooseDate(v)}>{v}<span>♡</span></button>)}</div>
    {wrong&&<p className="error">Oops, bestie! Try once more. Think of our special day 💗</p>}
   </div>}
   {page>=2&&page<=7&&<div className="quiz">
    <div className="quiz-head"><p className="eyebrow">PAGE {String(page+1).padStart(2,'0')} / BESTIE QUIZ</p><span className="counter">QUESTION {page-1} OF 10</span></div>
    <div className="progress"><i style={{width:`${(page-1)*10}%`}}/></div>
    <h1>{questions[page-2].q}</h1><div className="options">{questions[page-2].opts.map((v,j)=><button key={v} className={`option ${answers[page-2]===j?'selected':''}`} onClick={()=>{choose(page-2,j);setWrong(false)}}>{v}<span>{answers[page-2]===j?'♥':'♡'}</span></button>)}</div>
    {wrong&&<p className="error">Pick an answer before moving on, bestie!</p>}
    <div className="actions"><button onClick={()=>nav(page-1)} className="back">← Back</button><button onClick={()=>nextQuiz(page-2)}>Next question →</button></div>
   </div>}
   {page===8&&<div className="quiz">
    <p className="eyebrow">PAGE 09 / FINAL ROUND</p><h1>Four last little things… <em>for my favorite girl.</em></h1>
    {questions.slice(6).map((q,k)=>{let i=k+6;return <div className="mini-q" key={i}><h3>{i+1}. {q.q}</h3><div className="mini-options">{q.opts.map((v,j)=><button key={v} className={`option ${answers[i]===j?'selected':''}`} onClick={()=>choose(i,j)}>{v}<span>{answers[i]===j?'♥':'♡'}</span></button>)}</div></div>})}
    {wrong&&<p className="error">Answer all four to see your result 💕</p>}
    <div className="actions"><button className="back" onClick={()=>nav(7)}>← Back</button><button onClick={()=>{if([6,7,8,9].some(i=>answers[i]===undefined)){setWrong(true);return}finish()}}>See my score →</button></div>
   </div>}
   {page===9&&<div className="center birthday">
    <p className="eyebrow">PAGE 10 / HAPPY BIRTHDAY, MY DEAR ABEEHA</p>\n    <p className="score-line">Your bestie score: <strong>{score}/10</strong> ♡</p>
    <h1>Happy Birthday<br/><em>to my forever favorite!</em></h1>
    <div className="cake-scene">
      <div className="balloon b1">♡</div><div className="balloon b2">♡</div><div className="balloon b3">♡</div>
      <div className="cake"><div className="candles"><span className={blown?'off':''}/><span className={blown?'off':''}/><span className={blown?'off':''}/></div><div className="icing">♡　♡　♡</div><div className="cake-top"/><div className="cake-bottom"/></div>
      <div className="confetti">✦　✧　♡　✦　✧</div>
    </div>
    <button onClick={()=>setBlown(true)}>{blown?'Your wishes are on their way!':'Blow the candles ✨'}</button>
    {blown&&<div className="wish">Make a wish, Abeeha! May your life bloom with happiness, peace, laughter, and all the beautiful things you deserve. 🎂</div>}
    <p className="message">You are my sunshine, my comfort, and one of the sweetest blessings in my life. Thank you for being YOU. May every year bring you more reasons to smile.</p>
    <p className="urdu-names">میری جان • میری شہزادی • میرا بچہ • بیگم صاحبہ • جانی G • Darling</p>
    <p className="signature">Forever yours, with endless love ♡</p>
    <button className="back" onClick={()=>nav(0)}>Replay our little adventure ↻</button>
   </div>}
  </section>
  <footer>MADE WITH ♡ JUST FOR ABEEHA <span>•</span> {page===0?'A MEMORY IN THE MAKING':`PAGE ${Math.min(page+1,10)} OF 10`}</footer>
 </main>
}
createRoot(document.getElementById('root')).render(<App/>);
