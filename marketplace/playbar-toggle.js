(async()=>{for(;!Spicetify.React||!Spicetify.ReactDOM;)await new Promise(e=>setTimeout(e,10));var s,o,r,n,i,c,a,l,d,p,u,b,m,e;function g(e){console.log(`[DiscographyController] Phase: ${s} → `+e),s=e}function f(){console.log("[DiscographyController] ABORT triggered for artist: "+o),g("ABORTED"),o=null}function y(){console.log("[DiscographyController] Reset to IDLE"),s="IDLE",o=null}function h(e){var t=(null==e?void 0:e.status)||(null==(t=null==e?void 0:e.response)?void 0:t.status)||(null==e?void 0:e.statusCode),e=((null==e?void 0:e.message)||"").toString();return 429===t||e.includes("429")||e.toLowerCase().includes("rate")}async function N(e){var t=["ARTISTVIEW"];if(!t.includes(s))throw new Error(`Invalid phase: ${s}. Expected one of: `+t.join(", "));if("ABORTED"===s)return console.log("[DiscographyController] Aborted during artistview"),null;if(null==(t=null==Spicetify?void 0:Spicetify.CosmosAsync)||!t.get)return console.warn("[DiscographyController] CosmosAsync.get not available"),null;try{var a=`https://spclient.wg.spotify.com/artistview/v1/artist/${e}?market=from_token`,o=(console.log("[DiscographyController] Fetching ArtistView: "+a),await Spicetify.CosmosAsync.get(a));return"ABORTED"===s?(console.log("[DiscographyController] Aborted after artistview fetch"),null):o}catch(e){return console.error("[DiscographyController] ArtistView fetch failed:",e),h(e)&&(console.warn("[DiscographyController] 429 during ArtistView — aborting"),g("ABORTED")),null}}function v(e){if(!e)return null;var t,a,o,r,i=e.uri||(null==(i=null==e?void 0:e.link)?void 0:i.uri)||(null==(i=null==e?void 0:e.album)?void 0:i.uri)||"",l="string"==typeof i&&i.includes(":")?i.split(":").pop():"",l=e.id||l||"";let n=e.name||e.title||e.displayName||e.release_name||"";return n||"object"!=typeof e||(null!=(t=e.album)&&t.name?n=e.album.name:null!=(t=e.metadata)&&t.name?n=e.metadata.name:null!=(t=e.content)&&t.name?n=e.content.name:null!=(t=e.header)&&t.title?n=e.header.title:null!=(t=e.header)&&t.subtitle?n=e.header.subtitle:null!=(t=e.headerData)&&t.title&&(n=e.headerData.title)),l&&n&&(t=(e.album_type||e.albumType||e.type||e.release_type||"").toString().toLowerCase(),a=["album","single","compilation","appears_on","ep"].includes(t),o="string"==typeof i&&i.includes("album"),a||o)?(a=e.release_date||e.releaseDate||e.release_date_iso||e.date||"",r=(null==(r=null==(o=e.images||(null==(o=null==e?void 0:e.coverArt)?void 0:o.sources)||(null==(o=null==e?void 0:e.image)?void 0:o.sources)||[])?void 0:o[0])?void 0:r.url)||(null==(r=null==o?void 0:o[0])?void 0:r.uri)||(null==(o=null==e?void 0:e.image)?void 0:o.url)||"",{id:l,name:n,release_date:a,album_type:t,uri:i||(l?"spotify:album:"+l:""),imageUrl:r}):null}async function I(e){if(console.log("[DiscographyController] fetchDiscographyForArtist called: "+e),o&&o!==e&&(console.log(`[DiscographyController] Artist changed from ${o} to ${e} — aborting previous work`),f()),r.has(e))return console.log("[DiscographyController] Returning cached result for "+e),r.get(e)||[];if(o===e&&"IDLE"!==s&&"DONE"!==s)return console.log(`[DiscographyController] Already processing ${e}, returning current result`),i;o=e,y();try{g("ARTISTVIEW");var t,a=await N(e);return a&&"ABORTED"!==s?(function t(e,a,o=0){var r;!e||10<o||(Array.isArray(e)?e.forEach(e=>t(e,a,o+1)):"object"==typeof e&&((r=v(e))&&!a.has(r.id)&&a.set(r.id,r),Object.values(e).forEach(e=>t(e,a,o+1))))}(a,t=new Map),await(async(a,o,r)=>{var e;if(null!=(e=null==Spicetify?void 0:Spicetify.CosmosAsync)&&e.get){let e=0,t=0;for(;t<r;){if("ABORTED"===s)return;var i=`https://api.spotify.com/v1/artists/${a}/albums?include_groups=album,single,compilation,appears_on&limit=50&offset=`+e;try{console.log(`[DiscographyController] Fetching artist albums page ${t+1}: `+i);var l=await Spicetify.CosmosAsync.get(i),n=Array.isArray(null==l?void 0:l.items)?l.items:[];if(0===n.length)break;if(n.forEach(e=>{e=v(e);e&&!o.has(e.id)&&o.set(e.id,e)}),null==l||!l.next)break;t+=1,e+=50,await c(5e3)}catch(e){console.error("[DiscographyController] Artist albums page fetch failed:",e),h(e)&&console.warn("[DiscographyController] 429 during artist albums paging — stopping");break}}}})(e,t,2),0===t.size?(console.log("[DiscographyController] No releases found in ArtistView"),g("DONE"),y(),[]):(i=Array.from(t.values()).sort((e,t)=>t.release_date.localeCompare(e.release_date)),console.log(`[DiscographyController] ArtistView pass complete: ${i.length} releases`),g("DONE"),console.log(`[DiscographyController] Pipeline complete (lazy hydration enabled): ${i.length} releases`),r.set(e,i),i)):(console.log("[DiscographyController] ArtistView failed or aborted"),y(),[])}catch(e){return console.error("[DiscographyController] Unexpected error in pipeline:",e),g("ABORTED"),y(),i}finally{"ABORTED"!==s&&y()}}function F(){Spicetify.Player.togglePlay(),console.log("[Custom Playbar] Play/Pause toggled")}function V(){Spicetify.Player.back(),console.log("[Custom Playbar] Previous track")}function $(){Spicetify.Player.next(),console.log("[Custom Playbar] Next track")}function Q(){Spicetify.Player.toggleShuffle(),a.isShuffle=!a.isShuffle,x(),console.log("[Custom Playbar] Shuffle toggled:",a.isShuffle)}function R(){Spicetify.Player.toggleRepeat(),a.repeat=(a.repeat+1)%3,w(),console.log("[Custom Playbar] Repeat toggled:",a.repeat)}function x(){var e=document.querySelector(".shuffle-btn");e&&e.classList.toggle("active",a.isShuffle)}function w(){var e=document.querySelector(".repeat-btn");e&&(e.classList.toggle("active",0<a.repeat),e.classList.toggle("repeat-one",2===a.repeat))}function _(){var e=document.querySelector(".main-trackInfo-name a[href]");e?(e.click(),console.log("[Custom Playbar] Clicked original track title")):console.log("[Custom Playbar] Could not find original track element")}function j(e){var t=document.querySelectorAll(".main-trackInfo-artists a[href]");t[e]?(t[e].click(),console.log("[Custom Playbar] Clicked original artist at index:",e)):console.log("[Custom Playbar] Could not find original artist element at index:",e)}function k(){if(null!=(e=null==(e=null==Spicetify?void 0:Spicetify.Player)?void 0:e.data)&&e.item){var e=Spicetify.Player.data.item;let o=e.artists||[];var t=(null==(t=null==(t=e.images)?void 0:t[0])?void 0:t.url)||(null==(t=null==(t=null==(t=e.album)?void 0:t.images)?void 0:t[0])?void 0:t.url)||"",a=document.querySelector(".track-popup-cover"),i=document.querySelector(".track-popup-name");let r=document.querySelector(".track-popup-artist");a&&t&&(a.src=t,a.oncontextmenu=e=>{var t;(e=e).preventDefault(),e.stopPropagation(),(t=document.querySelector(".main-trackInfo-name a[href]"))?(e=new MouseEvent("contextmenu",{bubbles:!0,cancelable:!0,view:window,button:2,clientX:e.clientX,clientY:e.clientY}),t.dispatchEvent(e),console.log("[Custom Playbar] Opened track context menu")):console.log("[Custom Playbar] Could not find track element for context menu")}),i&&(t=e.name||"Unknown Track",i.textContent=t,i.onclick=e=>{e.preventDefault(),e.stopPropagation(),_()}),r&&(r.innerHTML="",0<o.length?o.forEach((e,t)=>{var a=document.createElement("span");a.textContent=e.name||"Unknown Artist",a.className="artist-name-link",a.style.cursor="pointer",a.onclick=e=>{e.preventDefault(),e.stopPropagation(),j(t)},r.appendChild(a),t<o.length-1&&((e=document.createElement("span")).textContent=", ",e.className="artist-separator",r.appendChild(e))}):r.textContent="Unknown Artist")}}function J(e){e.stopPropagation(),(e=document.querySelector(".track-info-popup"))&&(e.classList.toggle("visible"),k())}function C(){var t=Spicetify.Player.getVolume(),e=document.querySelector(".volume-slider-fill"),a=document.querySelector(".volume-btn");if(e&&(e.style.width=100*t+"%"),a){let e="";e=0===t?'<svg viewBox="0 0 24 24" class="playbar-icon"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/></svg>':t<.33?'<svg viewBox="0 0 24 24" class="playbar-icon"><path d="M7 9v6h4l5 5V4l-5 5H7z"/></svg>':t<.67?'<svg viewBox="0 0 24 24" class="playbar-icon"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.26 2.5-4.02z"/></svg>':'<svg viewBox="0 0 24 24" class="playbar-icon"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.26 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>',a.innerHTML=e}}function O(e){e.stopPropagation(),(e=document.querySelector(".volume-slider-container"))&&(e.classList.toggle("visible"),C())}function S(){var e,t=document.querySelector(".play-pause-btn");t&&(e="function"==typeof Spicetify.Player.isPlaying?Spicetify.Player.isPlaying():!1===(null==(e=Spicetify.Player.data)?void 0:e.is_paused),t.classList.toggle("is-playing",!0===e),t.classList.toggle("is-paused",!0!==e),t.innerHTML=e?'<svg viewBox="0 0 24 24" class="playbar-icon"><path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/></svg>':'<svg viewBox="0 0 24 24" class="playbar-icon"><path d="M8 5v14l11-7z"/></svg>')}function L(){var e,t,a=document.querySelector(".playbar-progress-fill"),o=document.querySelector(".playbar-time-current"),r=document.querySelector(".playbar-time-total");null!=(e=null==Spicetify?void 0:Spicetify.Player)&&e.data&&(e=Spicetify.Player.getProgress(),0<(t=Spicetify.Player.getDuration()))&&(a&&(a.style.width=Math.min(e/t*100,100)+"%"),o&&(o.textContent=A(e)),r)&&(r.textContent=A(t))}function E(){var e,t,a=document.querySelector(".playbar-track-name");a&&(null!=(e=null==(e=null==Spicetify?void 0:Spicetify.Player)?void 0:e.data)&&e.item?(t=(null==(t=(e=Spicetify.Player.data.item).artists)?void 0:t.map(e=>e.name).join(", "))||"Unknown Artist",a.textContent=`${e.name||"Unknown"} - `+t):(t=null==(e=Spicetify.Player.data)?void 0:e.track)&&(e=(null==(e=t.metadata)?void 0:e.artist_name)||"Unknown Artist",t=(null==(t=t.metadata)?void 0:t.title)||"Unknown",a.textContent=t+" - "+e),k())}function A(e){e=Math.floor(e/1e3);return Math.floor(e/60)+":"+(e%60).toString().padStart(2,"0")}function K(){var e=document.querySelector('[data-testid="lyrics-button"]');e&&(e.click(),console.log("[Custom Playbar] Lyrics opened"))}function U(){var e=document.querySelector('[data-testid="control-button-queue"]');e&&(e.click(),console.log("[Custom Playbar] Queue opened"))}function M(e,t,a){var o=document.createElement("button");return o.className="custom-playbar-btn",o.setAttribute("aria-label",t),o.setAttribute("title",t),o.innerHTML=e,o.addEventListener("click",a),o}function Y(){let t=setInterval(()=>{if(null!=Spicetify&&Spicetify.Player&&document.body){clearInterval(t);{let e=document.getElementById("custom-playbar-styles");e||((e=document.createElement("style")).id="custom-playbar-styles",document.head.appendChild(e)),e.textContent=`
    /* Hide original playbar */
    .Root__now-playing-bar,
    .player-controls,
    footer.Root__now-playing-bar {
      display: none !important;
    }

    /* Custom playbar container */
    .custom-playbar-container {
      position: fixed !important;
      bottom: 0 !important;
      left: 0 !important;
      right: 0 !important;
      height: 90px !important;
      background: linear-gradient(to top, rgba(0, 0, 0, 0.95), rgba(0, 0, 0, 0.85)) !important;
      border-top: 1px solid rgba(255, 255, 255, 0.1) !important;
      display: flex !important;
      align-items: center !important;
      gap: 16px !important;
      padding: 0 16px !important;
      z-index: 9999 !important;
      overflow: visible !important;
      box-sizing: border-box !important;
    }

    /* Custom playbar button styling */
    .custom-playbar-btn {
      flex-shrink: 0;
      width: 48px;
      height: 48px;
      border-radius: 50%;
      border: none;
      background: rgba(255, 255, 255, 0.1);
      color: #fff;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s ease;
      padding: 0;
    }

    .custom-playbar-btn:hover {
      background: rgba(255, 255, 255, 0.2);
      color: var(--text-bright-accent, #1db954);
      transform: scale(1.1);
    }

    .custom-playbar-btn:active {
      transform: scale(0.95);
    }

    /* Play/pause distinct colors */
    .custom-playbar-btn.play-pause-btn {
      background: var(--text-bright-accent, #1db954);
      color: #000;
    }

    .custom-playbar-btn.play-pause-btn.is-paused {
      background: rgba(255, 255, 255, 0.15);
      color: #fff;
    }

    .custom-playbar-btn.play-pause-btn:hover {
      box-shadow: 0 0 10px rgba(29, 185, 84, 0.6);
    }

    /* Active button states */
    .custom-playbar-btn.active {
      background: rgba(29, 185, 84, 0.2);
      color: var(--text-bright-accent, #1db954);
    }

    .custom-playbar-btn.repeat-one::after {
      content: "1";
      position: absolute;
      font-size: 10px;
      font-weight: bold;
      margin-top: 8px;
    }

    /* Playbar icon styling */
    .playbar-icon {
      width: 24px;
      height: 24px;
      fill: currentColor;
    }

    /* Progress bar container */
    .playbar-progress-container {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-grow: 1;
      min-width: 200px;
    }

    .playbar-time {
      font-size: 12px;
      color: rgba(255, 255, 255, 0.6);
      min-width: 35px;
    }

    .playbar-progress-bar {
      flex-grow: 1;
      height: 4px;
      background: rgba(255, 255, 255, 0.2);
      border-radius: 2px;
      cursor: pointer;
      position: relative;
    }

    .playbar-progress-fill {
      height: 100%;
      background: var(--text-bright-accent, #1db954);
      border-radius: 2px;
      width: 0%;
      position: relative;
    }

    .playbar-progress-thumb {
      position: absolute;
      right: -6px;
      top: 50%;
      transform: translateY(-50%);
      width: 12px;
      height: 12px;
      background: #fff;
      border-radius: 50%;
      cursor: grab;
      opacity: 0;
      transition: opacity 0.2s ease;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
      pointer-events: auto;
      z-index: 10;
    }

    .playbar-progress-thumb:active {
      cursor: grabbing;
    }

    .playbar-progress-bar:hover .playbar-progress-fill {
      background: var(--text-bright-accent, #1db954);
      box-shadow: 0 0 8px var(--text-bright-accent, #1db954);
    }

    .playbar-progress-bar:hover .playbar-progress-thumb {
      opacity: 1;
    }

    /* Track info */
    .track-info-wrapper {
      position: relative;
      display: flex;
      align-items: center;
    }

    .playbar-track-info {
      min-width: 200px;
      max-width: 250px;
      padding: 8px 12px;
      background: rgba(255, 255, 255, 0.05);
      border-radius: 4px;
      color: #fff;
      font-size: 13px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      transition: background 0.2s ease;
    }

    .playbar-track-info:hover {
      background: rgba(255, 255, 255, 0.1);
    }

    .playbar-track-name {
      display: block;
      color: rgba(255, 255, 255, 0.8);
    }

    /* Track info popup */
    .track-info-popup {
      position: absolute;
      bottom: 64px;
      left: 0;
      transform: translateY(10px);
      background: rgba(40, 40, 40, 0.98);
      border-radius: 8px;
      padding: 16px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5);
      opacity: 0;
      visibility: hidden;
      transition: all 0.2s ease;
      pointer-events: none;
      z-index: 10000;
      min-width: 300px;
    }

    .track-info-popup.visible {
      opacity: 1;
      visibility: visible;
      transform: translateY(0);
      pointer-events: all;
    }

    .track-popup-content {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .track-popup-cover-container {
      width: 100%;
      aspect-ratio: 1;
      border-radius: 4px;
      overflow: hidden;
      background: rgba(255, 255, 255, 0.1);
    }

    .track-popup-cover {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .track-popup-details {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .track-popup-name {
      font-size: 16px;
      font-weight: 600;
      color: #fff;
      line-height: 1.4;
      cursor: pointer;
      transition: color 0.2s ease;
    }

    .track-popup-name:hover {
      color: var(--spice-button, #1db954);
    }

    .track-popup-artist {
      font-size: 14px;
      color: rgba(255, 255, 255, 0.7);
    }

    .artist-name-link {
      transition: color 0.2s ease;
    }

    .artist-name-link:hover {
      color: var(--spice-button, #1db954);
    }

    .artist-separator {
      color: rgba(255, 255, 255, 0.7);
    }

    .track-popup-actions {
      display: flex;
      gap: 8px;
      justify-content: flex-end;
    }

    .track-popup-btn {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      border: none;
      background: rgba(255, 255, 255, 0.1);
      color: #fff;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s ease;
    }

    .track-popup-btn:hover {
      background: rgba(255, 255, 255, 0.2);
      transform: scale(1.1);
    }

    .track-popup-icon {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }

    /* Scrollbar styling for custom playbar */
    .custom-playbar-container::-webkit-scrollbar {
      height: 4px;
    }

    .custom-playbar-container::-webkit-scrollbar-track {
      background: transparent;
    }

    .custom-playbar-container::-webkit-scrollbar-thumb {
      background: rgba(255, 255, 255, 0.2);
      border-radius: 2px;
    }

    .custom-playbar-container::-webkit-scrollbar-thumb:hover {
      background: rgba(255, 255, 255, 0.3);
    }

    /* Volume slider */
    .volume-wrapper {
      position: relative;
      display: flex;
      align-items: center;
    }

    .volume-slider-container {
      position: absolute;
      bottom: 64px;
      right: -8px;
      transform: translateY(10px);
      background: rgba(40, 40, 40, 0.98);
      border-radius: 8px;
      padding: 12px 16px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5);
      opacity: 0;
      visibility: hidden;
      transition: all 0.2s ease;
      pointer-events: none;
      z-index: 10000;
      min-width: 150px;
    }

    .volume-slider-container.visible {
      opacity: 1;
      visibility: visible;
      transform: translateY(0);
      pointer-events: all;
    }

    .volume-slider-bar {
      width: 100%;
      height: 6px;
      background: rgba(255, 255, 255, 0.2);
      border-radius: 3px;
      cursor: pointer;
      position: relative;
    }

    .volume-slider-fill {
      height: 100%;
      background: var(--text-bright-accent, #1db954);
      border-radius: 3px;
      width: 100%;
      transition: width 0.1s ease;
      position: relative;
    }

    .volume-slider-thumb {
      position: absolute;
      right: -6px;
      top: 50%;
      transform: translateY(-50%);
      width: 12px;
      height: 12px;
      background: #fff;
      border-radius: 50%;
      cursor: grab;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
      pointer-events: auto;
      z-index: 10;
    }

    .volume-slider-thumb:active {
      cursor: grabbing;
    }

    .volume-slider-bar:hover .volume-slider-fill {
      background: var(--text-bright-accent, #1db954);
      box-shadow: 0 0 8px var(--text-bright-accent, #1db954);
    }

    .volume-slider-bar:hover .volume-slider-thumb {
      box-shadow: 0 0 8px rgba(29, 185, 84, 0.6);
    }

    /* Adjust body to account for fixed playbar */
    body {
      padding-bottom: 90px;
    }
  `}var e=(()=>{var e=document.createElement("div");e.id="custom-playbar-container",e.className="custom-playbar-container",(t=M('<svg viewBox="0 0 24 24" class="playbar-icon"><path d="M8 5v14l11-7z"/></svg>',"Play/Pause",F)).classList.add("play-pause-btn"),e.appendChild(t),e.appendChild(M('<svg viewBox="0 0 24 24" class="playbar-icon"><path d="M6 6h2v12H6V6zm3.5 6l8.5 6V6z"/></svg>',"Previous",V)),e.appendChild(M('<svg viewBox="0 0 24 24" class="playbar-icon"><path d="M16 18h2V6h-2v12zM6 18l8.5-6L6 6v12z"/></svg>',"Next",$)),(t=M('<svg viewBox="0 0 24 24" class="playbar-icon"><path d="M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z"/></svg>',"Shuffle",Q)).classList.add("shuffle-btn"),e.appendChild(t),(t=M('<svg viewBox="0 0 24 24" class="playbar-icon"><path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z"/></svg>',"Repeat",R)).classList.add("repeat-btn"),e.appendChild(t),(t=document.createElement("div")).className="playbar-progress-container",t.innerHTML=`
    <span class="playbar-time playbar-time-current">0:00</span>
    <div class="playbar-progress-bar">
      <div class="playbar-progress-fill">
        <div class="playbar-progress-thumb"></div>
      </div>
    </div>
    <span class="playbar-time playbar-time-total">0:00</span>
  `;let o=t.querySelector(".playbar-progress-bar");var r=t.querySelector(".playbar-progress-thumb");if(o){let t=!1,a=e=>{var t=o.getBoundingClientRect(),e=e.clientX-t.left,e=Math.max(0,Math.min(1,e/t.width)),t=Spicetify.Player.getDuration();Spicetify.Player.seek(t*e),L()};o.addEventListener("click",e=>{t||a(e)}),r&&r.addEventListener("mousedown",e=>{e.preventDefault(),e.stopPropagation(),t=!0,a(e)}),o.addEventListener("mousedown",e=>{e.target!==o&&!e.target.classList.contains("playbar-progress-fill")||(e.preventDefault(),t=!0,a(e))}),document.addEventListener("mousemove",e=>{t&&(e.preventDefault(),a(e))}),document.addEventListener("mouseup",()=>{t=t&&!1})}e.appendChild(t),(r=document.createElement("div")).className="volume-wrapper",(t=M('<svg viewBox="0 0 24 24" class="playbar-icon"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.26 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>',"Volume",e=>O(e))).classList.add("volume-btn"),r.appendChild(t),(t=document.createElement("div")).className="volume-slider-container",t.addEventListener("click",e=>e.stopPropagation()),t.innerHTML=`
    <div class="volume-slider-bar">
      <div class="volume-slider-fill">
        <div class="volume-slider-thumb"></div>
      </div>
    </div>
  `;let i=t.querySelector(".volume-slider-bar");var l=t.querySelector(".volume-slider-thumb");if(i){let t=!1,a=e=>{var t=i.getBoundingClientRect(),e=e.clientX-t.left,e=Math.max(0,Math.min(1,e/t.width));Spicetify.Player.setVolume(e),C()};i.addEventListener("click",e=>{t||a(e)}),l&&l.addEventListener("mousedown",e=>{e.preventDefault(),e.stopPropagation(),t=!0,a(e)}),i.addEventListener("mousedown",e=>{e.target!==i&&!e.target.classList.contains("volume-slider-fill")||(e.preventDefault(),e.stopPropagation(),t=!0,a(e))}),document.addEventListener("mousemove",e=>{t&&(e.preventDefault(),a(e))}),document.addEventListener("mouseup",()=>{t=t&&!1})}r.appendChild(t),e.appendChild(r),(l=document.createElement("div")).className="track-info-wrapper",(t=document.createElement("div")).className="playbar-track-info",t.innerHTML='<span class="playbar-track-name">No track playing</span>',t.style.cursor="pointer",t.addEventListener("click",e=>J(e)),l.appendChild(t),(r=document.createElement("div")).className="track-info-popup",r.addEventListener("click",e=>e.stopPropagation()),r.innerHTML=`
    <div class="track-popup-content">
      <div class="track-popup-cover-container">
        <img class="track-popup-cover" src="" alt="Cover art" />
      </div>
      <div class="track-popup-details">
        <div class="track-popup-name">Track Name</div>
        <div class="track-popup-artist">Artist Name</div>
      </div>
      <div class="track-popup-actions">
        <button class="track-popup-btn" data-action="like" title="Add to Liked Songs">
          <svg viewBox="0 0 16 16" class="track-popup-icon">
            <path d="M15.724 4.22A4.313 4.313 0 0 0 12.192.814a4.269 4.269 0 0 0-3.622 1.13.837.837 0 0 1-1.14 0 4.272 4.272 0 0 0-6.21 5.855l5.916 7.05a1.128 1.128 0 0 0 1.727 0l5.916-7.05a4.228 4.228 0 0 0 .945-3.577z"></path>
          </svg>
        </button>
      </div>
    </div>
  `;var t=r.querySelector('[data-action="like"]'),a=r.querySelector('[data-action="queue"]');return t&&t.addEventListener("click",()=>{Spicetify.Player.toggleHeart(),console.log("[Custom Playbar] Toggled like")}),a&&a.addEventListener("click",()=>{var e=document.querySelector('[data-testid="add-to-queue-button"]');e&&(e.click(),console.log("[Custom Playbar] Added to queue"))}),l.appendChild(r),e.appendChild(l),e.appendChild(M('<svg viewBox="0 0 16 16" class="playbar-icon"><path d="M13.426 2.574a2.831 2.831 0 0 0-4.797 1.55l3.247 3.247a2.831 2.831 0 0 0 1.55-4.797zM10.5 8.118l-2.619-2.62A63303.13 63303.13 0 0 0 4.74 9.075L2.065 12.12a1.287 1.287 0 0 0 1.816 1.816l3.06-2.688 3.56-3.129z"/></svg>',"Lyrics",K)),e.appendChild(M('<svg viewBox="0 0 16 16" class="playbar-icon"><path d="M15 15H1v-1.5h14V15zm0-4.5H1V9h14v1.5zm-14-7A2.5 2.5 0 0 1 3.5 1h9a2.5 2.5 0 0 1 0 5h-9A2.5 2.5 0 0 1 1 3.5z"/></svg>',"Queue",U)),e.appendChild(M('<svg viewBox="0 0 16 16" class="playbar-icon"><path d="M16 2.45c0-.8-.65-1.45-1.45-1.45H1.45C.65 1 0 1.65 0 2.45v11.1C0 14.35.65 15 1.45 15h5.557v-1.5H1.5v-11h13V7H16V2.45z"/><path d="M15.25 9.007a.75.75 0 0 1 .75.75v4.493a.75.75 0 0 1-.75.75H9.325a.75.75 0 0 1-.75-.75V9.757a.75.75 0 0 1 .75-.75z"/></svg>',"Mini Player",()=>{var e=document.querySelector('[data-testid="pip-toggle-button"]');e?(e.click(),console.log("[Custom Playbar] Mini player toggled")):console.warn("[Custom Playbar] Mini player button not found")})),e.appendChild(M('<svg viewBox="0 0 16 16" class="playbar-icon" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M0.25 3C0.25 2.0335 1.0335 1.25 2 1.25H5.375V2.75H2C1.86193 2.75 1.75 2.86193 1.75 3V5.42857H0.25V3ZM14 2.75H10.625V1.25H14C14.9665 1.25 15.75 2.0335 15.75 3V5.42857H14.25V3C14.25 2.86193 14.1381 2.75 14 2.75ZM1.75 10.5714V13C1.75 13.1381 1.86193 13.25 2 13.25H5.375V14.75H2C1.0335 14.75 0.25 13.9665 0.25 13V10.5714H1.75ZM14.25 13V10.5714H15.75V13C15.75 13.9665 14.9665 14.75 14 14.75H10.625V13.25H14C14.1381 13.25 14.25 13.1381 14.25 13Z" fill="currentColor"/></svg>',"Fullscreen",()=>{var e=document.querySelector('[data-testid="fullscreen-mode-button"]');e?(e.click(),console.log("[Custom Playbar] Fullscreen toggled")):console.warn("[Custom Playbar] Fullscreen button not found")})),e})();document.body.appendChild(e),Spicetify.Player.addEventListener("songchange",()=>{console.log("[Custom Playbar] Song changed"),E(),L(),k()}),Spicetify.Player.addEventListener("onplaypause",()=>{console.log("[Custom Playbar] Play/pause state changed"),S()}),window.setInterval(()=>{L()},200),setTimeout(()=>{E(),L(),a.isShuffle=Spicetify.Player.getShuffle(),a.repeat=Spicetify.Player.getRepeat(),S(),x(),w(),C(),k()},500),document.addEventListener("click",e=>{var t=document.querySelector(".volume-slider-container"),a=document.querySelector(".volume-btn"),a=(t&&a&&t.classList.contains("visible")&&(t.contains(e.target)||a.contains(e.target)||t.classList.remove("visible")),document.querySelector(".track-info-popup")),t=document.querySelector(".playbar-track-info");a&&t&&a.classList.contains("visible")&&(a.contains(e.target)||t.contains(e.target)||a.classList.remove("visible"))}),console.log("[Custom Playbar] Event listeners set up"),E(),L(),S(),a.isShuffle=Spicetify.Player.getShuffle(),a.repeat=Spicetify.Player.getRepeat(),x(),w(),console.log("[Custom Playbar] Extension loaded successfully")}},100);setTimeout(()=>{clearInterval(t),console.error("[Custom Playbar] Timeout waiting for DOM")},1e4)}function D(){var e=document.querySelector(".library-overlay");e&&e.classList.remove("visible")}function t(){var e=document.querySelector(".library-overlay");e&&e.classList.add("visible")}function P(e){var t=document.createElement("div"),a=(t.className="library-carousel-section",document.createElement("h2"));a.className="library-carousel-title",a.textContent=e.name,t.appendChild(a);let o=document.createElement("div");o.className="library-carousel-track",e.items.forEach(t=>{var e=document.createElement("a");e.href=t.href,e.className="library-card",e.style.backgroundColor=t.color,e.innerHTML=`
      <img src="${t.image}" alt="${t.title}" class="library-card-image" />
      <span class="library-card-title">${t.title}</span>
    `,e.addEventListener("click",e=>{e.preventDefault(),e.stopPropagation(),console.log("[Custom Library] Navigating to:",t.href,"Title:",t.title);e=document.querySelector(`a[href="${t.href}"]`);e?(console.log("[Custom Library] Found original link, clicking it"),D(),e.click()):(console.log("[Custom Library] Original link not found, using hash navigation"),D(),window.location.hash=t.href)}),o.appendChild(e)});var a=document.createElement("button"),e=(a.className="library-scroll-btn library-scroll-left",a.innerHTML='<svg viewBox="0 0 24 24" class="library-scroll-icon"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" fill="currentColor"/></svg>',a.addEventListener("click",()=>{o.scrollBy({left:-300,behavior:"smooth"})}),document.createElement("button")),r=(e.className="library-scroll-btn library-scroll-right",e.innerHTML='<svg viewBox="0 0 24 24" class="library-scroll-icon"><path d="M10 6L8.59 7.41 12.17 11 8.59 14.59 10 16l6-6z" fill="currentColor"/></svg>',e.addEventListener("click",()=>{o.scrollBy({left:300,behavior:"smooth"})}),document.createElement("div"));return r.className="library-carousel-wrapper",r.appendChild(a),r.appendChild(o),r.appendChild(e),t.appendChild(r),t}function X(){var e=(()=>{let t=document.createElement("div");t.className="library-overlay";var e=document.createElement("div"),a=(e.className="library-container",document.createElement("div")),o=(a.className="library-header",a.innerHTML=`
    <h1>Browse All</h1>
    <button class="library-close-btn" aria-label="Close">
      <svg viewBox="0 0 24 24" class="library-close-icon"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" fill="currentColor"/></svg>
    </button>
  `,a.querySelector(".library-close-btn"));o&&o.addEventListener("click",D),e.appendChild(a);let r=document.createElement("div");return r.className="library-content",l.forEach(e=>{r.appendChild(P(e))}),e.appendChild(r),t.appendChild(e),t.addEventListener("click",e=>{e.target===t&&D()}),t})();document.body.appendChild(e),new MutationObserver(()=>{var e=document.querySelector('button[aria-label="Browse"]');e&&!e.classList.contains("library-hooked")&&(e.classList.add("library-hooked"),e.addEventListener("click",()=>{console.log("[Custom Library] Browse button clicked, opening library overlay"),setTimeout(()=>{z(),t()},500)}))}).observe(document.body,{childList:!0,subtree:!0}),setTimeout(()=>{var e=document.querySelector('button[aria-label="Browse"]');e&&!e.classList.contains("library-hooked")&&(e.classList.add("library-hooked"),e.addEventListener("click",()=>{console.log("[Custom Library] Browse button clicked, opening library overlay"),setTimeout(()=>{z(),t()},500)}))},500)}function z(){console.log("[Custom Library] Extracting links from library page...");var e=document.querySelectorAll('a[href*="/genre/"], a[href*="/playlist/"], a[href="/concerts"]');console.log(`[Custom Library] Found ${e.length} category links in library page`);let r=[];if(e.forEach(t=>{var a=(null==(a=t.textContent)?void 0:a.trim())||"",o=t.getAttribute("href")||"",t=(null==(t=t.querySelector("img"))?void 0:t.src)||"";if(a&&o){let e=r.find(e=>"Browsing"===e.name);e||(e={name:"Browsing",items:[]},r.push(e)),e.items.push({title:a,href:o,color:"rgb(141, 103, 171)",image:t})}}),0<r.length){console.log(`[Custom Library] Successfully extracted ${e.length} category links from library page`);{e=r;let t=document.querySelector(".library-content");t&&(console.log("[Custom Library] Refreshing carousel with extracted links"),t.innerHTML="",[...l,...e].forEach(e=>{t.appendChild(P(e))}))}}}function G(t,i){var a,o=document.querySelector(".artist-artistDiscography-topBar"),l=null==o?void 0:o.closest("section");if(o&&l){l.classList.add("artist-discography-api-active");let e=l.querySelector(".artist-discography-custom-list");e||((e=document.createElement("div")).className="artist-discography-custom-list",(a=o.querySelector('a[href*="/artist/"]'))?null!=(a=a.parentElement)&&a.insertAdjacentElement("afterend",e):l.insertBefore(e,o.nextSibling)),e.innerHTML="",console.log(`[Discography] Rendering ${t.length} releases (numbered chips with lazy hydration)`);let r=document.createDocumentFragment();t.forEach((t,a)=>{let o=document.createElement("button");o.className="artist-discography-card",o.dataset.releaseId=t.id,o.dataset.index=String(a),o.textContent=String(a+1),i===t.id&&o.classList.add("active"),o.addEventListener("click",async()=>{console.log(`[Discography] Clicked chip ${a+1} (${t.id})`),null!=(e=null==(e=null==Spicetify?void 0:Spicetify.Platform)?void 0:e.History)&&e.push?Spicetify.Platform.History.push("/album/"+t.id):t.uri&&null!=(e=null==Spicetify?void 0:Spicetify.URI)&&e.open(t.uri),o.classList.add("hydrating");var e=await(async e=>{var t,a,o;if(console.log("[DiscographyController] Hydrating album on-demand: "+e),n.has(e))return{id:e,name:(o=n.get(e)).name||e,release_date:o.release_date||"",album_type:o.album_type||"",uri:"spotify:album:"+e,imageUrl:(null==(o=null==(o=o.images)?void 0:o[0])?void 0:o.url)||""};if(console.log("[DiscographyController] Waiting 30s before fetching album details..."),await c(3e4),null!=(o=null==Spicetify?void 0:Spicetify.CosmosAsync)&&o.get)try{var r="https://api.spotify.com/v1/albums/"+e,i=(console.log("[DiscographyController] Fetching album details: "+r),await Spicetify.CosmosAsync.get(r));if(i)return n.set(e,i),console.log("[DiscographyController] ✅ Hydrated: "+i.name),{id:e,name:i.name||e,release_date:i.release_date||"",album_type:i.album_type||"",uri:i.uri||"spotify:album:"+e,imageUrl:(null==(a=null==(t=i.images)?void 0:t[0])?void 0:a.url)||""}}catch(e){console.error("[DiscographyController] Album hydration failed:",e),h(e)&&console.warn("[DiscographyController] 429 on album fetch — will retry on next click")}else console.warn("[DiscographyController] CosmosAsync.get not available");return null})(t.id);e?(console.log("[Discography] ✅ Hydrated: "+e.name),o.textContent=e.name,o.classList.remove("hydrating"),o.classList.add("hydrated"),o.title=`${e.name} (${e.release_date})`):(o.classList.remove("hydrating"),console.log("[Discography] Could not hydrate album details"))}),o.title=`Album ${a+1} (${t.release_date})`,r.appendChild(o)}),e.appendChild(r)}}async function q(){var e=(null==(e=((null==(e=document.querySelector('.artist-artistDiscography-topBar a[href*="/artist/"]'))?void 0:e.getAttribute("href"))||window.location.pathname).match(/\/artist\/([A-Za-z0-9]+)/))?void 0:e[1])||null;e?document.querySelector(".artist-discography-custom-list")||(console.log("[Discography] Building discography for artist:",e),0===(e=await I(e)).length?console.log("[Discography] No releases found from API"):G(e,null)):console.log("[Discography] No artist ID found")}async function W(){d||(document.querySelector(".artist-artistDiscography-topBar")&&q(),(d=new MutationObserver(async e=>{var t=document.querySelector(".artist-artistDiscography-topBar"),a=document.querySelector(".artist-discography-navbar");t&&!a&&(console.log("[Discography] New artist page detected - building navbar..."),"IDLE"!==s&&"DONE"!==s&&f(),null!=d&&d.disconnect(),await new Promise(e=>setTimeout(e,500)),await q(),d)&&d.observe(document.body,{childList:!0,subtree:!0})})).observe(document.body,{childList:!0,subtree:!0}))}function Z(){return new Promise(o=>{var e,t,r,i,l,a;console.log("[Custom Sidebar] Attempting to load library items from Spotify APIs...");try{if("undefined"!=typeof Spicetify&&Spicetify.Platform){console.log("[Custom Sidebar] Found Spicetify.Platform API, attempting to fetch library...");let a=null==(e=Spicetify.Platform)?void 0:e.LibraryAPI;if(a)return console.log("[Custom Sidebar] Found LibraryAPI, fetching items..."),console.log("[Custom Sidebar] Exploring LibraryAPI methods:",Object.keys(a).slice(0,20)),void Promise.all([null==(t=a.getContents)?void 0:t.call(a,{limit:1e3}).catch(()=>null),null==(r=a.getTracks)?void 0:r.call(a,{limit:1e3}).catch(()=>null),null==(i=a.getAlbums)?void 0:i.call(a,{limit:1e3}).catch(()=>null),null==(l=a.getPlaylists)?void 0:l.call(a,{limit:1e3}).catch(()=>null)]).then(e=>{var[e]=e,t=[];if(e&&e.items&&0<e.items.length){console.log(`[Custom Sidebar] ✅ Successfully fetched ${e.items.length} library items via API`),console.log(`[Custom Sidebar] Total library size: ${e.unfilteredTotalLength} items`),t=[...e.items],a._likedSongsUri?(console.log("[Custom Sidebar] Found _likedSongsUri, adding Liked Songs to sidebar..."),e=a._likedSongsUri,t.unshift({name:"Liked Songs",type:"playlist",uri:e,owner:{name:"Spotify"},images:[{url:"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath fill='%231DB954' d='M15.724 4.22A4.313 4.313 0 0 0 12.192.814a4.269 4.269 0 0 0-3.622 1.13.837.837 0 0 1-1.14 0 4.272 4.272 0 0 0-6.21 5.855l5.916 7.05a1.128 1.128 0 0 0 1.727 0l5.916-7.05a4.228 4.228 0 0 0 .945-3.577z'/%3E%3C/svg%3E"}]}),console.log("[Custom Sidebar] ✅ Added Liked Songs to sidebar"),console.log("[Custom Sidebar] Total items now: "+t.length)):console.log("[Custom Sidebar] _likedSongsUri not found in LibraryAPI");{e=t;console.log("[Custom Sidebar] Processing API library items...");let g={likedSongs:{name:"Liked Songs",type:"likedSongs",icon:'<svg viewBox="0 0 16 16"><path d="M15.724 4.22A4.313 4.313 0 0 0 12.192.814a4.269 4.269 0 0 0-3.622 1.13.837.837 0 0 1-1.14 0 4.272 4.272 0 0 0-6.21 5.855l5.916 7.05a1.128 1.128 0 0 0 1.727 0l5.916-7.05a4.228 4.228 0 0 0 .945-3.577z"/></svg>',isExpanded:!0,items:[]},pinned:{name:"Pinned & Saved",type:"pinned",icon:'<svg viewBox="0 0 16 16"><path d="M8.822.797a2.72 2.72 0 0 1 3.847 0l2.534 2.533a2.72 2.72 0 0 1 0 3.848l-3.678 3.678-1.337 4.988-4.486-4.486L1.28 15.78a.75.75 0 0 1-1.06-1.06l4.422-4.422L.156 5.812l4.987-1.337L8.822.797z"/></svg>',isExpanded:!0,items:[]},playlists:{name:"Playlists",type:"playlist",icon:'<svg viewBox="0 0 16 16"><path d="M15 15H1v-1.5h14V15zm0-4.5H1V9h14v1.5zm-14-7A2.5 2.5 0 0 1 3.5 1h9a2.5 2.5 0 0 1 0 5h-9A2.5 2.5 0 0 1 1 3.5z"/></svg>',isExpanded:!0,items:[]},albums:{name:"Albums",type:"album",icon:'<svg viewBox="0 0 16 16"><path d="M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8"/><path d="M8 6.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3M5 8a3 3 0 1 1 6 0 3 3 0 0 1-6 0"/></svg>',isExpanded:!0,items:[]},podcasts:{name:"Podcasts & Shows",type:"podcast",icon:'<svg viewBox="0 0 16 16"><path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0m3.669 11.538a1 1 0 0 1-1.375.417c-1.011-.616-2.277-.904-3.496-.69-1.074.186-2.09.685-2.882 1.414a1 1 0 0 1-1.408-1.416A7.75 7.75 0 0 1 6.57 9.31c1.496-.262 3.044.075 4.32.907a1 1 0 0 1 .417 1.375m1.853-2.883a1 1 0 0 1-1.375.417c-1.011-.616-2.277-.904-3.496-.69a6.75 6.75 0 0 0-2.914 1.414 1 1 0 0 1-1.408-1.416 8.75 8.75 0 0 1 3.793-1.841c1.496-.262 3.044.075 4.32.907a1 1 0 0 1 .417 1.375M13.979 5.7a1 1 0 0 1-1.375.417c-1.011-.616-2.277-.904-3.496-.69a5.75 5.75 0 0 0-2.914 1.414 1 1 0 0 1-1.408-1.416 7.75 7.75 0 0 1 3.793-1.841c1.496-.262 3.044.075 4.32.907a1 1 0 0 1 .417 1.375"/></svg>',isExpanded:!0,items:[]}},f=(b.clear(),0);e.forEach(t=>{var e,a,o,r,i,l,n;try{var s=(null==(e=t.type)?void 0:e.toLowerCase())||"",c=t.uri||"",d=t.name||"",p=(null==(a=t.owner)?void 0:a.name)||(null==(r=null==(o=t.artists)?void 0:o[0])?void 0:r.name)||"",u=(null==(l=null==(i=t.images)?void 0:i[0])?void 0:l.url)||(null==(n=t.image)?void 0:n.url)||"",b=t.addedAt||"";if(d&&c){let e="playlists";"liked songs"===d.toLowerCase()||"liked tracks"===d.toLowerCase()||c.includes("37i9dQZF1DXcBWIGoYsB")?e="likedSongs":"1970-01-01T00:00:00Z"===b||t.pin||t.pinned?e="pinned":"album"===s?e="albums":"show"===s||"episode"===s||"podcast"===s?e="podcasts":"playlist"!==s&&"collection"!==s||(e="playlists");var m=p?s.charAt(0).toUpperCase()+s.slice(1)+" • "+p:s.charAt(0).toUpperCase()+s.slice(1);g[e].items.push({title:d,subtitle:m,image:u,uri:c}),f++}}catch(e){console.log("[Custom Sidebar] Error processing API item:",e)}}),e=(p=Object.values(g).filter(e=>0<e.items.length)).map(e=>`${e.name} (${e.items.length})`).join(", "),console.log(`[Custom Sidebar] ✅ Processed ${f} API items into categories: `+e),m=!0,T()}}else console.log("[Custom Sidebar] No items returned from API, falling back to DOM extraction"),o()}).catch(e=>{console.log("[Custom Sidebar] LibraryAPI calls failed:",e),o()})}"undefined"!=typeof window&&window.Spotify&&(console.log("[Custom Sidebar] Found window.Spotify, exploring..."),a=window.Spotify,console.log("[Custom Sidebar] Spotify object keys:",Object.keys(a).slice(0,10)))}catch(e){console.log("[Custom Sidebar] Error accessing Spotify internals:",e)}console.log("[Custom Sidebar] ℹ️  Note: Spotify uses virtual scrolling - only ~11 items visible at once"),console.log("[Custom Sidebar] ℹ️  The sidebar will show currently visible items only"),console.log("[Custom Sidebar] ℹ️  Items will update as you scroll the original library"),o()})}function H(){if(!m){console.log("[Custom Sidebar] Extracting library items...");let s={pinned:{name:"Pinned & Saved",type:"pinned",icon:'<svg viewBox="0 0 16 16"><path d="M8.822.797a2.72 2.72 0 0 1 3.847 0l2.534 2.533a2.72 2.72 0 0 1 0 3.848l-3.678 3.678-1.337 4.988-4.486-4.486L1.28 15.78a.75.75 0 0 1-1.06-1.06l4.422-4.422L.156 5.812l4.987-1.337L8.822.797z"/></svg>',isExpanded:!0,items:[]},playlists:{name:"Playlists",type:"playlist",icon:'<svg viewBox="0 0 16 16"><path d="M15 15H1v-1.5h14V15zm0-4.5H1V9h14v1.5zm-14-7A2.5 2.5 0 0 1 3.5 1h9a2.5 2.5 0 0 1 0 5h-9A2.5 2.5 0 0 1 1 3.5z"/></svg>',isExpanded:!0,items:[]},albums:{name:"Albums",type:"album",icon:'<svg viewBox="0 0 16 16"><path d="M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8"/><path d="M8 6.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3M5 8a3 3 0 1 1 6 0 3 3 0 0 1-6 0"/></svg>',isExpanded:!0,items:[]},podcasts:{name:"Podcasts & Shows",type:"podcast",icon:'<svg viewBox="0 0 16 16"><path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0m3.669 11.538a1 1 0 0 1-1.375.417c-1.011-.616-2.277-.904-3.496-.69-1.074.186-2.09.685-2.882 1.414a1 1 0 0 1-1.408-1.416A7.75 7.75 0 0 1 6.57 9.31c1.496-.262 3.044.075 4.32.907a1 1 0 0 1 .417 1.375m1.853-2.883a1 1 0 0 1-1.375.417c-1.011-.616-2.277-.904-3.496-.69a6.75 6.75 0 0 0-2.914 1.414 1 1 0 0 1-1.408-1.416 8.75 8.75 0 0 1 3.793-1.841c1.496-.262 3.044.075 4.32.907a1 1 0 0 1 .417 1.375M13.979 5.7a1 1 0 0 1-1.375.417c-1.011-.616-2.277-.904-3.496-.69a5.75 5.75 0 0 0-2.914 1.414 1 1 0 0 1-1.408-1.416 7.75 7.75 0 0 1 3.793-1.841c1.496-.262 3.044.075 4.32.907a1 1 0 0 1 .417 1.375"/></svg>',isExpanded:!0,items:[]}};b.clear();var e=document.querySelectorAll(".main-yourLibraryX-listItem");0<e.length&&console.log("[Custom Sidebar] Sample item HTML:",e[0].outerHTML.substring(0,200));let c=0;e.forEach(t=>{var a=t.querySelector('[data-encore-id="listRowTitle"]'),o=t.querySelector('[data-encore-id="listRowSubtitle"]'),r=t.querySelector(".main-image-image");if(a&&o){a=(null==(a=a.textContent)?void 0:a.trim())||"",o=(null==(o=o.textContent)?void 0:o.trim())||"",r=(null==r?void 0:r.src)||"";if(a){c++;var i,l=a+":"+o,n=(b.set(l,t),o.toLowerCase());let e="playlists";n.includes("pinned")||null!=(i=t.getAttribute("aria-label"))&&i.toLowerCase().includes("pinned")?e="pinned":n.includes("playlist")?e="playlists":n.includes("album")?e="albums":n.includes("podcast")||n.includes("show")||n.includes("episode")?e="podcasts":(i=t.className).includes("album")?e="albums":(i.includes("episode")||i.includes("podcast"))&&(e="podcasts"),s[e].items.push({title:a,subtitle:o,image:r,uri:l}),console.log(`[Custom Sidebar] Item: "${a}" | "${o}" | Category: `+e)}}});e=(p=Object.values(s).filter(e=>0<e.items.length)).map(e=>`${e.name} (${e.items.length})`).join(", ");console.log(`[Custom Sidebar] Extracted ${c} valid items into categories: `+e)}}function B(e){let t,o,l=e.toLowerCase().trim();e=document.getElementById("custom-sidebar-container");if(e){var r,i=e.querySelector(".custom-sidebar-standalone-item"),n=(i&&(r=(null==(t=i.querySelector(".custom-sidebar-item-title"))?void 0:t.textContent)||"",n=(null==(o=i.querySelector(".custom-sidebar-item-subtitle"))?void 0:o.textContent)||"",r=r.toLowerCase().includes(l)||n.toLowerCase().includes(l),""===l||r?i.style.display="flex":i.style.display="none"),e.querySelectorAll(".custom-sidebar-folder"));let a=p.filter(e=>"likedSongs"!==e.type);n.forEach((e,t)=>{let o,r=a[t];if(r){t=e.querySelectorAll(".custom-sidebar-item");let a=0;t.forEach((e,t)=>{var t=r.items[t];t&&(t=t.title.toLowerCase().includes(l)||t.subtitle.toLowerCase().includes(l),""===l||t?(e.style.display="flex",a++):e.style.display="none")});var t=e.querySelector(".custom-sidebar-folder-header"),i=e.querySelector(".custom-sidebar-folder-content"),e=(0===a&&""!==l?e.style.display="none":(e.style.display="block",""===l||r.isExpanded||(r.isExpanded=!0,null!=(o=null==t?void 0:t.querySelector(".custom-sidebar-folder-arrow"))&&o.classList.add("expanded"),i&&(i.style.display="block"))),null==t?void 0:t.querySelector(".custom-sidebar-folder-count"));e&&0<a?e.textContent=a.toString():e&&(e.textContent=r.items.length.toString())}})}}function ee(){let a=document.createElement("div");a.id="custom-sidebar-container",a.className="custom-sidebar-container";var e=document.createElement("div"),t=(e.className="custom-sidebar-header",document.createElement("div")),o=(t.className="custom-sidebar-header-top",t.innerHTML=`
    <h2>Your Library</h2>
    <button type="button" class="custom-sidebar-create-btn" aria-label="Create" title="Create playlist">
      <svg data-encore-id="icon" role="img" aria-hidden="true" viewBox="0 0 16 16">
        <path d="M15.25 8a.75.75 0 0 1-.75.75H8.75v5.75a.75.75 0 0 1-1.5 0V8.75H1.5a.75.75 0 0 1 0-1.5h5.75V1.5a.75.75 0 0 1 1.5 0v5.75h5.75a.75.75 0 0 1 .75.75"></path>
      </svg>
    </button>
  `,e.appendChild(t),document.createElement("div")),e=(o.className="custom-sidebar-search-container",o.innerHTML=`
    <svg class="custom-sidebar-search-icon" viewBox="0 0 24 24">
      <path d="M15.5 1h-8C6.12 1 5 2.12 5 3.5v17C5 21.88 6.12 23 7.5 23h8c1.38 0 2.5-1.12 2.5-2.5v-17C18 2.12 16.88 1 15.5 1zm-4 21c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z"/>
    </svg>
    <input type="text" class="custom-sidebar-search-input" placeholder="Search your library..." />
  `,e.appendChild(o),a.appendChild(e),t.querySelector(".custom-sidebar-create-btn")),t=(e&&e.addEventListener("click",()=>{var e=document.querySelector('[aria-label="Create"]');e&&e.click()}),o.querySelector(".custom-sidebar-search-input")),e=(t&&t.addEventListener("input",e=>{B(e.target.value)}),document.createElement("div")),o=(e.className="custom-sidebar-content",a.appendChild(e),document.createElement("div"));o.className="custom-sidebar-resize-handle",a.appendChild(o);let r=!1,i=0,l=0;return o.addEventListener("mousedown",e=>{r=!0,i=e.clientX,l=a.offsetWidth,document.body.style.userSelect="none",document.body.style.cursor="col-resize",e.preventDefault()}),document.addEventListener("mousemove",e=>{var t;r&&(e=e.clientX-i,e=Math.max(200,Math.min(600,l+e)),a.style.width=e+"px",t=document.querySelector(".Root__main-view"))&&(t.style.setProperty("margin-left",e+"px","important"),t.style.setProperty("max-width",`calc(100vw - ${e}px)`,"important"))}),document.addEventListener("mouseup",()=>{r&&(r=!1,document.body.style.userSelect="",document.body.style.cursor="")}),a}function T(){var e,a,o=document.getElementById("custom-sidebar-container");if(o){let t=o.querySelector(".custom-sidebar-content");t&&(o=(null==(o=o.querySelector(".custom-sidebar-search-input"))?void 0:o.value)||"",t.innerHTML="",(e=p.find(e=>"likedSongs"===e.type))&&0<e.items.length&&(e=e.items[0],(a=document.createElement("div")).className="custom-sidebar-standalone-item",a.innerHTML=`
      <img src="${e.image}" alt="${e.title}" class="custom-sidebar-item-image" />
      <div class="custom-sidebar-item-info">
        <div class="custom-sidebar-item-title">${e.title}</div>
        <div class="custom-sidebar-item-subtitle">${e.subtitle}</div>
      </div>
    `,a.addEventListener("click",()=>{var e;null!=(e=null==Spicetify?void 0:Spicetify.Platform)&&e.History&&(Spicetify.Platform.History.push("/collection/tracks"),console.log("[Custom Sidebar] Navigated to Liked Songs: /collection/tracks"))}),t.appendChild(a)),p.filter(e=>"likedSongs"!==e.type).forEach(e=>{t.appendChild((t=>{var e=document.createElement("div");e.className="custom-sidebar-folder";let a=document.createElement("div"),o=(a.className="custom-sidebar-folder-header",a.innerHTML=`
    <div class="custom-sidebar-folder-icon">${t.icon}</div>
    <span class="custom-sidebar-folder-title">${t.name}</span>
    <span class="custom-sidebar-folder-count">${t.items.length}</span>
    <div class="custom-sidebar-folder-arrow ${t.isExpanded?"expanded":""}">
      <svg viewBox="0 0 16 16"><path d="M4.97.47a.75.75 0 0 0 0 1.06L11.44 8l-6.47 6.47a.75.75 0 1 0 1.06 1.06L13.56 8 6.03.47a.75.75 0 0 0-1.06 0"></path></svg>
    </div>
  `,a.addEventListener("click",()=>{var e;t.isExpanded=!t.isExpanded,null!=(e=a.querySelector(".custom-sidebar-folder-arrow"))&&e.classList.toggle("expanded"),o.style.display=t.isExpanded?"block":"none"}),e.appendChild(a),document.createElement("div"));return o.className="custom-sidebar-folder-content",o.style.display=t.isExpanded?"block":"none",t.items.forEach(i=>{var e=document.createElement("div");e.className="custom-sidebar-item",e.innerHTML=`
      <img src="${i.image}" alt="${i.title}" class="custom-sidebar-item-image" />
      <div class="custom-sidebar-item-info">
        <div class="custom-sidebar-item-title">${i.title}</div>
        <div class="custom-sidebar-item-subtitle">${i.subtitle}</div>
      </div>
    `,e.addEventListener("click",()=>{var t;if(i.uri)try{let e="";if("Liked Songs"===i.title)console.log("[Custom Sidebar] Navigating to Liked Songs collection..."),e="/collection/tracks";else{var a=i.uri.split(":");if("spotify"!==a[0])return void console.log("[Custom Sidebar] Invalid URI format:",i.uri);if(!(3<=a.length))return void console.log("[Custom Sidebar] Could not parse URI:",i.uri);var o=a[1],r=a[2];e=`/${o}/`+r}null!=(t=null==Spicetify?void 0:Spicetify.Platform)&&t.History&&e?(Spicetify.Platform.History.push(e),console.log("[Custom Sidebar] Navigated to:",i.title,e)):e?console.log("[Custom Sidebar] History API not available"):console.log("[Custom Sidebar] No path generated for URI:",i.uri)}catch(e){console.log("[Custom Sidebar] Navigation error:",e)}}),o.appendChild(e)}),e.appendChild(o),e})(e))}),o)&&B(o)}}function te(){console.log("[Custom Sidebar] Initializing..."),console.log("[Custom Sidebar] ⚠️  Note: Due to Spotify's virtual scrolling, only currently visible items (~11) will appear in the sidebar"),console.log("[Custom Sidebar] ℹ️  The sidebar will auto-update every 5 seconds as you scroll the original library");{let e=document.getElementById("custom-sidebar-styles");e||((e=document.createElement("style")).id="custom-sidebar-styles",document.head.appendChild(e)),e.textContent=`
    /* Hide original sidebar */
    .Root__nav-bar {
      display: none !important;
    }

    /* Custom Sidebar Container */
    .custom-sidebar-container {
      position: fixed;
      left: 0;
      top: 60px;
      width: 280px;
      height: calc(100vh - 150px);
      background: #000000;
      border-right: 1px solid #282828;
      display: flex;
      flex-direction: column;
      z-index: 9;
      overflow: hidden;
      resize: horizontal;
    }

    /* Resizable edge */
    .custom-sidebar-resize-handle {
      position: absolute;
      right: 0;
      top: 0;
      width: 4px;
      height: 100%;
      cursor: col-resize;
      background: transparent;
      transition: background 0.2s;
      z-index: 10;
    }

    .custom-sidebar-resize-handle:hover {
      background: #1db954;
    }

    /* Sidebar Header */
    .custom-sidebar-header {
      padding: 0;
      display: flex;
      flex-direction: column;
      border-bottom: 1px solid #282828;
      flex-shrink: 0;
      gap: 0;
    }

    .custom-sidebar-header-top {
      padding: 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }

    .custom-sidebar-header h2 {
      margin: 0;
      font-size: 16px;
      font-weight: 700;
      color: #ffffff;
      flex: 1;
    }

    /* Search Container */
    .custom-sidebar-search-container {
      position: relative;
      padding: 8px 16px;
    }

    .custom-sidebar-search-input {
      width: 100%;
      padding: 8px 12px 8px 36px;
      background: #282828;
      border: 1px solid #404040;
      border-radius: 24px;
      color: #ffffff;
      font-size: 14px;
      font-family: inherit;
      outline: none;
      transition: all 0.2s;
      box-sizing: border-box;
    }

    .custom-sidebar-search-input::placeholder {
      color: #b3b3b3;
    }

    .custom-sidebar-search-input:focus {
      border-color: #1db954;
      background: #333333;
    }

    .custom-sidebar-search-icon {
      position: absolute;
      left: 24px;
      top: 50%;
      transform: translateY(-50%);
      width: 16px;
      height: 16px;
      fill: #b3b3b3;
      pointer-events: none;
    }

    /* Create Button */
    .custom-sidebar-create-btn {
      background: transparent;
      border: none;
      cursor: pointer;
      width: 24px;
      height: 24px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 4px;
      transition: all 0.2s;
      color: #b3b3b3;
      padding: 0;
      flex-shrink: 0;
    }

    .custom-sidebar-create-btn:hover {
      background: #282828;
      color: #ffffff;
    }

    .custom-sidebar-create-btn:active {
      background: #1db954;
      color: #000000;
    }

    .custom-sidebar-create-btn svg {
      width: 100%;
      height: 100%;
      fill: currentColor;
    }

    /* Sidebar Content */
    .custom-sidebar-content {
      flex: 1;
      overflow-y: auto;
      overflow-x: hidden;
      padding: 8px 0;
    }

    .custom-sidebar-content::-webkit-scrollbar {
      width: 12px;
    }

    .custom-sidebar-content::-webkit-scrollbar-track {
      background: transparent;
    }

    .custom-sidebar-content::-webkit-scrollbar-thumb {
      background: #282828;
      border-radius: 6px;
      border: 2px solid #000000;
    }

    .custom-sidebar-content::-webkit-scrollbar-thumb:hover {
      background: #3e3e3e;
    }

    /* Folder Category */
    .custom-sidebar-folder {
      margin-bottom: 4px;
    }

    .custom-sidebar-folder-header {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 8px 16px;
      cursor: pointer;
      transition: background 0.2s;
      user-select: none;
    }

    .custom-sidebar-folder-header:hover {
      background: #1a1a1a;
    }

    .custom-sidebar-folder-icon {
      width: 20px;
      height: 20px;
      flex-shrink: 0;
    }

    .custom-sidebar-folder-icon svg {
      width: 100%;
      height: 100%;
      fill: #b3b3b3;
    }

    .custom-sidebar-folder-title {
      flex: 1;
      font-size: 14px;
      font-weight: 700;
      color: #ffffff;
    }

    .custom-sidebar-folder-count {
      font-size: 12px;
      color: #b3b3b3;
      background: #282828;
      padding: 2px 8px;
      border-radius: 12px;
      font-weight: 600;
    }

    .custom-sidebar-folder-arrow {
      width: 16px;
      height: 16px;
      transition: transform 0.2s;
      flex-shrink: 0;
    }

    .custom-sidebar-folder-arrow.expanded {
      transform: rotate(90deg);
    }

    .custom-sidebar-folder-arrow svg {
      width: 100%;
      height: 100%;
      fill: #b3b3b3;
    }

    /* Folder Content */
    .custom-sidebar-folder-content {
      padding: 4px 0;
    }

    /* Standalone Item (Liked Songs at top level) */
    .custom-sidebar-standalone-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 16px;
      margin: 8px 0;
      cursor: pointer;
      transition: background 0.2s;
      border-bottom: 1px solid #282828;
    }

    .custom-sidebar-standalone-item:hover {
      background: #1a1a1a;
    }

    /* Sidebar Item */
    .custom-sidebar-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 8px 16px 8px 48px;
      cursor: pointer;
      transition: background 0.2s;
    }

    .custom-sidebar-item:hover {
      background: #1a1a1a;
    }

    .custom-sidebar-item-image {
      width: 40px;
      height: 40px;
      border-radius: 4px;
      object-fit: cover;
      flex-shrink: 0;
      background: #282828;
    }

    .custom-sidebar-item-info {
      flex: 1;
      min-width: 0;
    }

    .custom-sidebar-item-title {
      font-size: 14px;
      font-weight: 400;
      color: #ffffff;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .custom-sidebar-item-subtitle {
      font-size: 12px;
      color: #b3b3b3;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      margin-top: 2px;
    }

    /* Adjust main content area */
    .Root__main-view {
      margin-left: 280px;
      max-width: calc(100vw - 280px) !important;
      box-sizing: border-box !important;
      width: auto !important;
      overflow-x: hidden !important;
    }
  `}let t=setInterval(()=>{var e=document.querySelectorAll(".main-yourLibraryX-listItem");5<e.length&&(clearInterval(t),console.log("[Custom Sidebar] Library loaded with",e.length,"visible items."),Z().then(()=>{m||(console.log("[Custom Sidebar] API didn't load data, extracting from DOM..."),H());var e=ee();document.body.appendChild(e),T(),m?console.log(`[Custom Sidebar] ✅ Using API data - ${p.reduce((e,t)=>e+t.items.length,0)} items loaded, no periodic updates needed`):(console.log("[Custom Sidebar] Using DOM extraction - enabling periodic updates"),u&&clearInterval(u),u=window.setInterval(()=>{H(),T()},2e3),console.log("[Custom Sidebar] Auto-updating every 2 seconds"))}))},500);setTimeout(()=>{var e;clearInterval(t),document.getElementById("custom-sidebar-container")||(console.log("[Custom Sidebar] Force initializing after timeout"),H(),e=ee(),document.body.appendChild(e),T(),u=window.setInterval(()=>{H(),T()},2e3))},1e4)}s="IDLE",o=null,r=new Map,n=new Map,a={isPlaying:!(c=t=>new Promise(e=>setTimeout(e,t))),isShuffle:!(i=[]),repeat:0,volume:1},l=[{name:"Main Categories",items:[{title:"Music",href:"/genre/0JQ5DAqbMKFSi39LMRT0Cy",color:"rgb(220, 20, 140)",image:"https://i.scdn.co/image/ab67fb8200008e2c21cf047fac53f26680dcad78"},{title:"Podcasts",href:"/genre/0JQ5DArNBzkmxXHCqFLx2J",color:"rgb(0, 100, 80)",image:"https://i.scdn.co/image/ab67fb8200005caf6cc0187b9ea66de1525c3cec"},{title:"Audiobooks",href:"/genre/0JQ5DAqbMKFKLfwjuJMoNC",color:"rgb(30, 50, 100)",image:"https://i.scdn.co/image/ab67fb8200005cafa6152f62518b4c3251858b21"},{title:"Live Events",href:"/concerts",color:"rgb(132, 0, 231)",image:"https://concerts.spotifycdn.com/images/live-events_category-image.jpg"}]},{name:"Genres",items:[{title:"Hip-Hop",href:"/genre/0JQ5DAqbMKFQ00XGBls6ym",color:"rgb(71, 125, 149)",image:"https://i.scdn.co/image/ab67fb8200005caf5f3752b3234e724f9cd6056f"},{title:"Pop",href:"/genre/0JQ5DAqbMKFEC4WFtoNRpw",color:"rgb(175, 40, 150)",image:"https://i.scdn.co/image/ab67fb8200005caf6171b9b0039f71854d4cd3c3"},{title:"Country",href:"/genre/0JQ5DAqbMKFKLfwjuJMoNC",color:"rgb(216, 64, 0)",image:"https://i.scdn.co/image/ab67fb8200005caf8573129e9a69a7482eca7879"},{title:"Rock",href:"/genre/0JQ5DAqbMKFDXXwE9BDJAr",color:"rgb(0, 100, 80)",image:"https://i.scdn.co/image/ab67fb8200005cafda4c849095796a9e5d2c4ddb"},{title:"R&B",href:"/genre/0JQ5DAqbMKFEZPnFQSFB1T",color:"rgb(186, 93, 7)",image:"https://i.scdn.co/image/ab67fb8200005caff4e38be86ca48a3b10884ae3"},{title:"Dance/Electronic",href:"/genre/0JQ5DAqbMKFHOzuVTgTizF",color:"rgb(71, 125, 149)",image:"https://i.scdn.co/image/ab67fb8200005caf26ada793217994216c79dad8"},{title:"Latin",href:"/genre/0JQ5DAqbMKFxXaXKP7zcDp",color:"rgb(175, 40, 150)",image:"https://i.scdn.co/image/ab67fb8200008e2c63003ca8561d50e223f5bcd8"},{title:"Jazz",href:"/genre/0JQ5DAqbMKFAj5xb0fwo9m",color:"rgb(141, 103, 171)",image:"https://i.scdn.co/image/ab67fb8200005cafa1bb187ec2f4606aa7101bad"},{title:"Metal",href:"/genre/0JQ5DAqbMKFDkd668ypn6O",color:"rgb(233, 20, 41)",image:"https://i.scdn.co/image/ab67fb8200005cafefa737b67ec51ec989f5a51d"},{title:"Classical",href:"/genre/0JQ5DAqbMKFPrEiAOxgac3",color:"rgb(125, 75, 50)",image:"https://i.scdn.co/image/ab67fb8200005caf4597370d1058e1ec3c1a56fa"},{title:"Indie",href:"/genre/0JQ5DAqbMKFCWjUTdzaG0e",color:"rgb(230, 30, 50)",image:"https://i.scdn.co/image/ab67fb8200005caf03086007caec2cceb4bce6d8"},{title:"Alternative",href:"/genre/0JQ5DAqbMKFTtlLYUHv8bT",color:"rgb(225, 51, 0)",image:"https://i.scdn.co/image/ab67fb8200005caf106e29a9f294cb4265da6af9"},{title:"K-pop",href:"/genre/0JQ5DAqbMKFGvOw3O4nLAf",color:"rgb(230, 30, 50)",image:"https://i.scdn.co/image/ab67fb8200005caf4b42030ee01cf793663dbb73"}]},{name:"Moods & Activities",items:[{title:"Workout",href:"/genre/0JQ5DAqbMKFAXlCG6QvYQ4",color:"rgb(119, 119, 119)",image:"https://i.scdn.co/image/ab67fb8200005caf6af6d83c78493644c9b0627b"},{title:"Party",href:"/genre/0JQ5DAqbMKFA3gk1Sm6Vjf",color:"rgb(141, 103, 171)",image:"https://i.scdn.co/image/ab67fb8200005caf0b0d0bfac454671832311615"},{title:"Chill",href:"/genre/0JQ5DAqbMKFFzDl7qN9Apr",color:"rgb(176, 98, 57)",image:"https://i.scdn.co/image/ab67fb8200005caf330ca3a3bfaf8b18407fb33e"},{title:"Sleep",href:"/genre/0JQ5DAqbMKFCuoRTxhYWow",color:"rgb(30, 50, 100)",image:"https://i.scdn.co/image/ab67fb8200005caf1cef0cee1e498abb8e74955f"},{title:"Focus",href:"/genre/0JQ5DAqbMKFCbimwdOYlsl",color:"rgb(165, 103, 82)",image:"https://i.scdn.co/image/ab67fb8200005caf9a27506d5dde68b9da373196"},{title:"Love",href:"/genre/0JQ5DAqbMKFAUsdyVjCQuL",color:"rgb(220, 20, 140)",image:"https://i.scdn.co/image/ab67fb8200005caf21c9a95a2702ce535fb07915"},{title:"Mood",href:"/genre/0JQ5DAqbMKFzHmL4tf05da",color:"rgb(225, 17, 140)",image:"https://i.scdn.co/image/ab67fb8200005cafe542e9b59b1d2ae04b46b91c"},{title:"Gaming",href:"/genre/0JQ5DAqbMKFCfObibaOZbv",color:"rgb(232, 17, 91)",image:"https://i.scdn.co/image/ab67fb8200005caf26dd3719e8824756914ae61f"},{title:"Travel",href:"/genre/0JQ5DAqbMKFAQy4HL4XU2D",color:"rgb(13, 114, 237)",image:"https://i.scdn.co/image/ab67fb8200005caf879a886d22672d9b5b987746"},{title:"Wellness",href:"/genre/0JQ5DAqbMKFLb2EqgLtpjC",color:"rgb(20, 138, 8)",image:"https://i.scdn.co/image/ab67fb8200005cafd4a8da930bccd56ebd7e48b0"},{title:"Student",href:"/genre/0JQ5DAqbMKFJw7QLnM27p6",color:"rgb(175, 40, 150)",image:"https://i.scdn.co/image/ab67fb8200005cafdad1281e13697e8d8cf8f347"}]},{name:"Curated Collections",items:[{title:"New Releases",href:"/genre/0JQ5DAqbMKFGaKcChsSgUO",color:"rgb(186, 93, 7)",image:"https://i.scdn.co/image/ab67fb8200005cafdccec075f58c20e8824f052c"},{title:"Charts",href:"/genre/0JQ5DAudkNjCgYMM0TZXDw",color:"rgb(141, 103, 171)",image:"https://charts-images.scdn.co/assets/locale_en/regional/weekly/region_global_default.jpg"},{title:"Trending",href:"/genre/0JQ5DAqbMKFQIL0AXnG5AK",color:"rgb(176, 40, 151)",image:"https://i.scdn.co/image/ab67fb8200005caf8e97784ff1e12e67ae922715"},{title:"Fresh Finds",href:"/genre/0JQ5DAqbMKFImHYGo3eTSg",color:"rgb(255, 0, 144)",image:"https://i.scdn.co/image/ab67fb8200005cafcc1499bbb8565f490858c2bc"},{title:"Decades",href:"/genre/0JQ5DAqbMKFIVNxQgRNSg0",color:"rgb(165, 103, 82)",image:"https://i.scdn.co/image/ab67fb8200005cafb7e805033eb938aa75d09336"},{title:"Made For You",href:"/genre/0JQ5DAt0tbjZptfcdMSKl3",color:"rgb(30, 50, 100)",image:"https://pickasso.spotifycdn.com/image/ab67c0de0000deef/dt/v1/img/topic/pop/1McMsnEElThX1knmY4oliG/en"},{title:"Discover",href:"/genre/0JQ5DAtOnAEpjOgUKwXyxj",color:"rgb(141, 103, 171)",image:"https://pickasso.spotifycdn.com/image/ab67c0de0000deef/dt/v1/img/dw/cover/en"}]}],p=[],u=d=null,b=new Map,m=!1,e=async function(){for(;!Spicetify;)await new Promise(e=>setTimeout(e,100));console.log("[Playbar Toggle] Initializing extension...");{let e=document.getElementById("custom-library-styles");e||((e=document.createElement("style")).id="custom-library-styles",document.head.appendChild(e)),e.textContent=`
    /* Library Overlay */
    .library-overlay {
      position: fixed;
      top: 60px;
      left: 280px;
      right: 280px;
      bottom: 90px;
      background: rgba(0, 0, 0, 0.95);
      z-index: 9998;
      opacity: 0;
      visibility: hidden;
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .library-overlay.visible {
      opacity: 1;
      visibility: visible;
    }

    /* Library Container */
    .library-container {
      background: linear-gradient(135deg, rgba(30, 30, 30, 0.98) 0%, rgba(20, 20, 20, 0.98) 100%);
      border-radius: 0;
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      box-shadow: none;
      border: none;
    }

    /* Library Header */
    .library-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 24px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      flex-shrink: 0;
    }

    .library-header h1 {
      margin: 0;
      font-size: 28px;
      font-weight: 700;
      color: #fff;
    }

    .library-close-btn {
      background: rgba(255, 255, 255, 0.1);
      border: none;
      border-radius: 50%;
      width: 40px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.2s ease;
      color: #fff;
    }

    .library-close-btn:hover {
      background: rgba(255, 255, 255, 0.2);
    }

    .library-close-icon {
      width: 24px;
      height: 24px;
    }

    /* Library Content */
    .library-content {
      overflow-y: auto;
      flex: 1;
      padding: 24px;
      display: flex;
      flex-direction: column;
      gap: 32px;
    }

    .library-content::-webkit-scrollbar {
      width: 8px;
    }

    .library-content::-webkit-scrollbar-track {
      background: rgba(255, 255, 255, 0.05);
      border-radius: 4px;
    }

    .library-content::-webkit-scrollbar-thumb {
      background: rgba(255, 255, 255, 0.2);
      border-radius: 4px;
    }

    .library-content::-webkit-scrollbar-thumb:hover {
      background: rgba(255, 255, 255, 0.3);
    }

    /* Carousel Section */
    .library-carousel-section {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .library-carousel-title {
      margin: 0;
      font-size: 18px;
      font-weight: 600;
      color: #fff;
      padding: 0 12px;
    }

    /* Carousel Wrapper with scroll buttons */
    .library-carousel-wrapper {
      position: relative;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .library-carousel-track {
      display: flex;
      gap: 12px;
      overflow-x: auto;
      scroll-behavior: smooth;
      padding: 0 4px;
      flex: 1;
      scroll-snap-type: x mandatory;
    }

    .library-carousel-track::-webkit-scrollbar {
      height: 6px;
    }

    .library-carousel-track::-webkit-scrollbar-track {
      background: rgba(255, 255, 255, 0.05);
      border-radius: 3px;
    }

    .library-carousel-track::-webkit-scrollbar-thumb {
      background: rgba(255, 255, 255, 0.2);
      border-radius: 3px;
    }

    /* Scroll Buttons */
    .library-scroll-btn {
      flex-shrink: 0;
      width: 36px;
      height: 36px;
      border-radius: 50%;
      border: none;
      background: rgba(29, 185, 84, 0.8);
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.2s ease;
      z-index: 2;
    }

    .library-scroll-btn:hover {
      background: var(--text-bright-accent, #1db954);
      transform: scale(1.1);
    }

    .library-scroll-btn:active {
      transform: scale(0.95);
    }

    .library-scroll-left {
      order: -1;
    }

    .library-scroll-icon {
      width: 20px;
      height: 20px;
    }

    /* Library Cards */
    .library-card {
      flex: 0 0 180px;
      aspect-ratio: 1;
      border-radius: 8px;
      display: flex;
      align-items: flex-end;
      justify-content: flex-start;
      padding: 12px;
      text-decoration: none;
      cursor: pointer;
      transition: all 0.2s ease;
      position: relative;
      overflow: hidden;
      scroll-snap-align: start;
      background-size: cover;
      background-position: center;
    }

    .library-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(to top, rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.2));
      z-index: 1;
    }

    .library-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 8px 16px rgba(0, 0, 0, 0.4);
    }

    .library-card:active {
      transform: translateY(-2px);
    }

    .library-card-image {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      z-index: 0;
    }

    .library-card-title {
      font-size: 14px;
      font-weight: 600;
      color: #fff;
      position: relative;
      z-index: 2;
      text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      word-break: break-word;
    }

    /* Responsive */
    @media (max-width: 768px) {
      .library-container {
        max-width: 95vw;
        max-height: 95vh;
      }

      .library-card {
        flex: 0 0 150px;
      }

      .library-carousel-title {
        font-size: 16px;
      }

      .library-header h1 {
        font-size: 24px;
      }
    }
  `}X();{let e=document.getElementById("custom-discography-styles");e||((e=document.createElement("style")).id="custom-discography-styles",document.head.appendChild(e)),e.textContent=`
    .artist-discography-api-active .artist-artistDiscography-section {
      display: none !important;
    }

    .artist-artistDiscography-topBar {
      display: flex !important;
      align-items: center;
      gap: 16px;
      flex-wrap: wrap;
      position: relative;
      z-index: 10;
    }

    .artist-discography-navbar {
      display: none !important;
    }

    .artist-discography-navbar::-webkit-scrollbar {
      display: none;
    }

    .artist-discography-tab {
      flex-shrink: 0;
      padding: 6px 12px;
      border-radius: 999px;
      background: #282828;
      color: #ffffff;
      font-size: 12px;
      font-weight: 600;
      border: 1px solid transparent;
      cursor: pointer;
      transition: all 0.2s ease;
      white-space: nowrap;
      font-family: inherit;
    }

    .artist-discography-tab:hover {
      background: #3a3a3a;
    }

    .artist-discography-tab.active {
      background: #1db954;
      color: #000000;
      border-color: #1db954;
    }

    .artist-artistDiscography-section.is-hidden {
      display: none;
    }

    .artist-discography-custom-list {
      display: flex;
      gap: 8px;
      align-items: center;
      overflow-x: auto;
      overflow-y: hidden;
      scrollbar-width: thin;
      scrollbar-color: rgba(255, 255, 255, 0.2) transparent;
      flex-wrap: nowrap;
      padding: 8px 0;
      width: 100%;
      position: relative;
      z-index: 1;
      scroll-behavior: smooth;
    }

    .artist-discography-custom-list::-webkit-scrollbar {
      height: 6px;
    }

    .artist-discography-custom-list::-webkit-scrollbar-track {
      background: transparent;
    }

    .artist-discography-custom-list::-webkit-scrollbar-thumb {
      background: rgba(255, 255, 255, 0.2);
      border-radius: 3px;
    }

    .artist-discography-custom-list::-webkit-scrollbar-thumb:hover {
      background: rgba(255, 255, 255, 0.3);
    }

    .artist-discography-card {
      flex-shrink: 0;
      padding: 8px 16px;
      border-radius: 20px;
      background: #282828;
      color: #ffffff;
      font-size: 13px;
      font-weight: 600;
      border: 1px solid rgba(255, 255, 255, 0.1);
      cursor: pointer;
      transition: all 0.2s ease;
      white-space: nowrap;
      font-family: inherit;
      text-decoration: none;
      display: flex;
      align-items: center;
      justify-content: center;
      min-width: 44px;
      height: 36px;
    }

    .artist-discography-card:hover {
      background: #3a3a3a;
      border-color: rgba(255, 255, 255, 0.2);
      transform: translateY(-2px);
    }

    .artist-discography-card:active {
      transform: translateY(0);
    }

    .artist-discography-card.active {
      background: #1db954;
      color: #000000;
      border-color: #1db954;
      box-shadow: 0 4px 12px rgba(29, 185, 84, 0.3);
    }

    .artist-discography-card.hydrating {
      opacity: 0.6;
      pointer-events: none;
    }

    .artist-discography-card.hydrated {
      background: #1db954;
      color: #000000;
      border-color: #1db954;
    }

    .artist-discography-card-image {
      display: none;
    }

    .artist-discography-card-title {
      font-size: 13px;
      font-weight: 600;
    }

    .artist-discography-card-meta {
      display: none;
    }
  `}W(),setTimeout(()=>{te()},2e3),Y()},(async()=>{await e()})()})();