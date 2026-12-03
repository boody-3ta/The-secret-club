import {store} from './store.js';
import {esc,ago} from './ui.js';
import {ACHIEVEMENTS} from './data.js';

export function NexusHome(root){
  const s=store.get();
  const games=(s.games||[]).slice(0,3);
  const unlocked=Object.keys(s.ach||{}).length;
  const total=s.wins+s.losses+s.draws;
  const xp=s.xp||0;
  const xpPct=Math.max(0,Math.min(100,Math.round((xp%1000)/10)));
  const ratingHist=s.ratingHist||[];
  const ratingDelta=ratingHist.length>1?ratingHist[ratingHist.length-1].e-ratingHist[ratingHist.length-2].e:0;
  const rating=s.elo||1200;
  const level=rating>=1800?'Master':rating>=1600?'Expert':rating>=1400?'Knight':'Rookie';
  const safeGames=games.length?games.map(g=>`<div class="nx-game"><span class="nx-game-avatar">♟</span><span class="nx-game-name">${esc(g.opp||'Opponent')}</span><b class="${g.myRes===1?'win':g.myRes===0?'loss':'draw'}">${g.myRes===1?'♜ Win':g.myRes===0?'× Loss':'½ Draw'}</b><small>• ${ago(g.t)}</small></div>`).join(''):'<div class="nx-empty">Your recent matches will appear here. <a href="#/play">Play your first game</a>.</div>';
  const awardNames=[['♛','First Win','gold'],['♞','Puzzle Master','silver'],['★','200 Games','bronze'],['♙','The Strategist','locked']];
  root.innerHTML=`<div class="nx-home">
    <section class="nx-hero">
      <div class="nx-moon"></div><div class="nx-orbit nx-orbit-a"></div><div class="nx-orbit nx-orbit-b"></div>
      <div class="nx-backpieces">♟　♞　♟　♜　♟</div>
      <div class="nx-hero-copy"><div class="nx-crown">♛</div><div class="nx-rule"></div><h1>NEXUS</h1><p class="nx-subtitle">THE PRIVATE CHESS CLUB</p><p class="nx-motto">Think <i>·</i> Plan <i>·</i> Win</p><a class="nx-play-now" href="#/game">▶ <span>Play Now</span> <b>›</b></a></div>
      <div class="nx-king">♚</div>
      <aside class="nx-rating"><div class="nx-rating-title">♛ &nbsp;Your Rating</div><div class="nx-rating-number">${rating} <small>${ratingDelta>0?`▲ +${ratingDelta}`:ratingDelta<0?`▼ ${ratingDelta}`:'—'}</small></div><div class="nx-xp"><i style="width:${xpPct}%"></i></div><p>${xp%1000} / 1000 XP</p><div class="nx-level"><b>♞</b><span>Level 1<strong>${level}</strong></span></div></aside>
    </section>
    <section class="nx-quick">
      <a class="nx-feature" href="#/play"><div class="nx-feature-art">♞ <small>♟</small></div><strong>Play vs Computer</strong><span>Challenge the AI</span><i>›</i></a>
      <a class="nx-feature" href="#/friends"><div class="nx-feature-art nx-pawns">♟　♟</div><strong>Local 2 Players</strong><span>Play with a friend</span><i>›</i></a>
      <a class="nx-feature" href="#/puzzles/daily"><div class="nx-feature-art nx-puzzle">♙</div><strong>Daily Puzzle</strong><span>Train your mind</span><i>›</i></a>
      <article class="nx-challenge"><h3>▦ &nbsp;Today's Challenge</h3><p>Solve the puzzle to earn<br>extra XP!</p><a href="#/puzzles/daily">Start Puzzle &nbsp; ›</a><b>♛</b></article>
    </section>
    <section class="nx-lower">
      <article class="nx-panel"><header><h2>◷ &nbsp;Recent Games</h2><a href="#/history">View All →</a></header><div class="nx-games">${safeGames}</div></article>
      <article class="nx-panel nx-achievements"><header><h2>🏆 &nbsp;Achievements</h2><a href="#/profile">View All →</a></header><div class="nx-awards">${awardNames.map(([symbol,title,tone])=>`<div class="nx-award"><b class="${tone}">${symbol}</b><small>${title}</small></div>`).join('')}</div><p class="nx-ach-count">${unlocked} of ${ACHIEVEMENTS.length} unlocked · ${total} games played</p></article>
      <article class="nx-quote"><b>“</b><blockquote>Chess is not just a game...<br>It's a battle of minds.</blockquote><span>— Nexus</span><i>♟　♞　♟</i></article>
    </section>
  </div>`;
}
