import React,{useState} from 'react';
import './media-card-lab.scss';

const configs={default:{radius:12,space:12,variant:'default'},featured:{radius:16,space:16,variant:'featured'},compact:{radius:6,space:8,variant:'compact'}};
const layers=[['poster','Media / poster'],['overlay','Play control'],['metadata','Metadata'],['container','Container']];
function Landscape(){return <svg viewBox="0 0 260 150" className="lab-landscape" aria-hidden="true"><rect width="260" height="150" fill="#e7b4a0"/><circle cx="190" cy="38" r="24" fill="#fddab0"/><path d="M0 140L0 97 64 20 127 97 161 58 260 124V150H0Z" fill="#685472"/><path d="M0 150V124L79 59 123 119 179 67 260 123V150Z" fill="#3b4264"/><path d="M0 150V139L60 110 123 144 179 108 260 135V150Z" fill="#202a48"/></svg>}
export default function MediaCardLab({compact=false}){
 const [variant,setVariant]=useState('default');
 const [exploded,setExploded]=useState(true);
 const [format,setFormat]=useState('React');
 const [playing,setPlaying]=useState(false);
 const config=configs[variant];
 const code=format==='React'?'<MediaCard\n  variant="'+variant+'"\n  title="The Next Chapter"\n  showPlay={true}\n/>':format==='Tokens'?JSON.stringify({radius:config.radius,spacing:config.space,surface:'#151617',text:'#ffffff'},null,2):'Use for title discovery.\nVariant: '+variant+'\nKeyboard: Tab → Play/Pause.\nEnsure labels and contrast.';
 return <section className={'media-lab '+(compact?'media-lab--compact':'')} aria-label="Interactive component demonstration">
 <header className="lab-head"><p className="editorial-kicker">Design system / component study</p><h2>Media Card</h2><p>Explore how four independent layers form one flexible component.</p><p className="lab-disclaimer">Independent demonstration · not a historical WBD component.</p></header>
 <div className="lab-controls" role="group" aria-label="Card variant">{Object.keys(configs).map(key=><button key={key} type="button" aria-pressed={variant===key} onClick={()=>{setVariant(key);setPlaying(false)}}>{key}</button>)}</div>
 <div className="lab-study" style={{'--lab-radius':config.radius+'px','--lab-space':config.space+'px'}} data-variant={variant}>
   <div className="lab-live"><p className="editorial-kicker">Live component</p><article className={'live-media-card live-media-card--'+variant+(playing?' is-playing':'')} data-variant={variant}><div className="live-media-card__art"><Landscape/><button type="button" className="lab-play" aria-pressed={playing} aria-label={playing?'Pause demonstration':'Play demonstration'} onClick={()=>setPlaying(p=>!p)}>{playing?'Ⅱ':'▶'}</button></div><div className="live-media-card__meta"><strong>The Next Chapter</strong><small>Component demo · {playing?'Playing state':'Ready'}</small></div></article><span className="lab-live-status" aria-live="polite">{playing?'Playing state active.':'Paused state active.'}</span></div>
   <div className="lab-anatomy"><p className="editorial-kicker">Exploded view</p><div className={'lab-explosion '+(!exploded?'is-assembled':'')} aria-hidden="true">{[...layers].reverse().map(([key,label],i)=><div key={key} className={'lab-layer lab-layer--'+key} style={{'--layer-index':i}}>{key==='poster'?<Landscape/>:key==='overlay'?<span>▶</span>:key==='metadata'?<><i/><i/></>:null}</div>)}</div><ol className="lab-layer-labels">{layers.map(([key,label])=><li key={key}>{label}</li>)}</ol><button type="button" className="lab-assemble" aria-pressed={!exploded} onClick={()=>setExploded(v=>!v)}>{exploded?'Assemble layers':'Explode layers'}</button></div>
 </div>
 <div className="lab-code-panel"><div className="lab-code-tabs" role="group" aria-label="Component code view">{['React','Tokens','Usage'].map(option=><button key={option} type="button" aria-pressed={format===option} onClick={()=>setFormat(option)}>{option}</button>)}</div><pre aria-live="polite"><code>{code}</code></pre><div className="lab-token-row"><span>radius {config.radius}px</span><span>space {config.space}px</span><span>{variant} variant</span></div></div>
 </section>
}
