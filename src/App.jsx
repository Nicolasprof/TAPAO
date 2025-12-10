import React, { useState, useEffect, useRef } from 'react';
import { Upload, Download, Trash2, FileText, Hand, ZoomIn, ZoomOut, ChevronLeft, ChevronRight } from 'lucide-react';

const HandImage = () => (
  <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-2xl">
    <g transform="rotate(-15 100 100)">
      <path d="M80,140 L120,140 L130,200 L70,200 Z" fill="#fca5a5" stroke="#991b1b" strokeWidth="3" />
      <rect x="50" y="50" width="100" height="100" rx="20" fill="#fca5a5" stroke="#991b1b" strokeWidth="3" />
      <rect x="45" y="10" width="22" height="60" rx="10" fill="#fca5a5" stroke="#991b1b" strokeWidth="3" />
      <rect x="70" y="5" width="22" height="70" rx="10" fill="#fca5a5" stroke="#991b1b" strokeWidth="3" />
      <rect x="95" y="0" width="22" height="75" rx="10" fill="#fca5a5" stroke="#991b1b" strokeWidth="3" />
      <rect x="120" y="10" width="22" height="60" rx="10" fill="#fca5a5" stroke="#991b1b" strokeWidth="3" />
      <ellipse cx="160" cy="110" rx="20" ry="35" transform="rotate(45 160 110)" fill="#fca5a5" stroke="#991b1b" strokeWidth="3" />
      <path d="M70,100 Q100,110 130,100" fill="none" stroke="#ef4444" strokeWidth="2" opacity="0.5" />
    </g>
  </svg>
);

const Character = ({ char, size = "md", zoom = 1, onClick, state = "idle" }) => {
  const isBig = size === "xl";
  const isFemale = char.gender === "female";
  let animClass = "";
  if (isBig && state === "idle") animClass = "animate-walk-in";
  if (state === "impact") animClass = "animate-head-snap";
  if (state === "running") animClass = "animate-run-away";

  const baseW = 120;
  const baseH = 300;
  const currentW = isBig ? 380 : baseW * zoom;
  const currentH = isBig ? 650 : baseH * zoom;
  const containerStyle = isBig
    ? { width: 380, height: 650, transform: "translateY(50px)", zIndex: 20 }
    : { width: currentW, height: currentH, zIndex: 10 };

  const cursorClass = isBig ? "cursor-default" : "cursor-pointer hover:brightness-110 transition-filter";
  const bubbleWidth = isBig ? "350px" : `${160 * zoom}px`;

  return (
    <div
      onClick={onClick}
      style={containerStyle}
      className={`relative flex flex-col items-center justify-end ${animClass} group select-none shrink-0 ${cursorClass}`}
    >
      <div
        className="absolute bg-white/95 backdrop-blur-sm border-2 border-slate-200 px-3 py-2 rounded-xl shadow-lg text-center z-40 transition-all flex items-center justify-center"
        style={{
          top: isBig ? "-100px" : `-${50 * zoom}px`,
          width: bubbleWidth,
          minHeight: isBig ? "60px" : `${40 * zoom}px`,
        }}
      >
        <p
          className="font-bold text-slate-800 break-words whitespace-normal leading-snug"
          style={{
            fontSize: isBig ? "20px" : `${11 * zoom}px`,
            wordBreak: "break-word",
            maxWidth: "100%",
          }}
        >
          {char.filename}
        </p>
        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-b-2 border-r-2 border-slate-200 rotate-45" />
      </div>

      <svg viewBox="0 0 100 220" className="w-full h-full drop-shadow-xl overflow-visible">
        <g transform="translate(0, 60)">
          <g transform="translate(0, 80)">
            {isFemale ? (
              <>
                <rect x="35" y="0" width="12" height="70" fill={char.skin} />
                <rect x="53" y="0" width="12" height="70" fill={char.skin} />
                <path d="M33,70 L49,70 L49,75 Q41,80 33,75 Z" fill="#1f2937" />
                <path d="M51,70 L67,70 L67,75 Q59,80 51,75 Z" fill="#1f2937" />
              </>
            ) : (
              <>
                <rect x="30" y="0" width="18" height="75" fill="#1f2937" />
                <rect x="52" y="0" width="18" height="75" fill="#1f2937" />
                <path d="M28,75 L50,75 L50,80 Q39,85 28,80 Z" fill="black" />
                <path d="M50,75 L72,75 L72,80 Q61,85 50,80 Z" fill="black" />
              </>
            )}
          </g>

          <rect x="42" y="-5" width="16" height="15" fill={char.skin} />
          <path
            d={
              isFemale
                ? "M25,10 Q15,15 15,30 L10,90 L90,90 L85,30 Q85,15 75,10 Z"
                : "M20,10 Q10,15 10,40 L20,95 L80,95 L90,40 Q90,15 80,10 Z"
            }
            fill={char.shirtColor}
            stroke="rgba(0,0,0,0.1)"
            strokeWidth="1"
          />
          <path d="M15,15 Q-5,40 5,70" stroke={char.skin} strokeWidth="12" fill="none" strokeLinecap="round" />
          <path d="M85,15 Q105,40 95,70" stroke={char.skin} strokeWidth="12" fill="none" strokeLinecap="round" />
          <rect x="35" y="30" width="30" height="20" fill="rgba(255,255,255,0.2)" rx="2" />
          <text x="50" y="44" fontSize="10" textAnchor="middle" fill="white" fontWeight="bold" opacity="0.8">
            PDF
          </text>
        </g>

        <g>
          {isFemale && (
            char.hairStyle === 0 ? (
              <path d="M10,40 Q50,-10 90,40 L90,120 Q50,130 10,120 Z" fill={char.hairColor} />
            ) : (
              <path d="M20,40 Q50,-40 80,40 L90,140 Q50,100 10,140 Z" fill={char.hairColor} />
            )
          )}
          <path d="M20,40 Q50,110 80,40 Q80,10 50,10 Q20,10 20,40" fill={char.skin} />
          {isFemale ? (
            <path d="M20,40 Q50,15 80,40 Q80,25 50,15 Q20,25 20,40" fill={char.hairColor} />
          ) : (
            <path d="M20,35 Q50,15 80,35 Q80,20 50,10 Q20,20 20,35" fill={char.hairColor} />
          )}
          <circle cx="35" cy="50" r="3" fill="black" />
          <circle cx="65" cy="50" r="3" fill="black" />
          {char.glasses && (
            <g stroke="#1e293b" strokeWidth="2" fill="rgba(255,255,255,0.3)">
              <rect x="25" y="45" width="20" height="12" rx="3" />
              <rect x="55" y="45" width="20" height="12" rx="3" />
              <line x1="45" y1="51" x2="55" y2="51" />
            </g>
          )}
          {state === "impact" || state === "running" ? (
            <g>
              <circle cx="50" cy="80" r="12" fill="#450a0a" stroke="#000" strokeWidth="1" />
              <path d="M42,75 L58,75" stroke="white" strokeWidth="2" />
              {state === "impact" && (
                <g className="animate-blood-spurt">
                  <path d="M50,80 Q40,120 20,140 L30,150 Q50,130 60,90 Z" fill="#ef4444" opacity="0.9" />
                  <circle cx="30" cy="110" r="4" fill="#ef4444" />
                  <circle cx="20" cy="130" r="5" fill="#b91c1c" />
                  <circle cx="40" cy="100" r="6" fill="#dc2626" />
                </g>
              )}
            </g>
          ) : (
            <path d="M40,80 Q50,85 60,80" stroke="#b45309" strokeWidth="2" fill="none" />
          )}
        </g>

        {isBig && state === "idle" && (
          <rect x="0" y="0" width="100" height="220" fill="transparent" className="cursor-crosshair" />
        )}
      </svg>
    </div>
  );
};

const App = () => {
  const [queue, setQueue] = useState(() => {
    const saved = localStorage.getItem("pdfQueueV12");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {}
    }
    return [];
  });
  const [activeChar, setActiveChar] = useState(null);
  const [slapState, setSlapState] = useState("idle");
  const [zoomLevel, setZoomLevel] = useState(0.8);
  const fileInputRef = useRef(null);
  const queueContainerRef = useRef(null);

  const styles = `
    @keyframes handSlap{
      0%{transform:translateX(150%) translateY(50%) rotate(45deg);opacity:0;}
      20%{transform:translateX(50%) translateY(0) rotate(10deg);opacity:1;}
      50%{transform:translateX(50%) translateY(-30%) rotate(-45deg);}
      60%{transform:translateX(-40%) translateY(20%) rotate(5deg) scale(1.2);}
      100%{transform:translateX(-50%) translateY(100%) rotate(0);opacity:0;}
    }
    @keyframes bloodSpurt{
      0%{opacity:0;transform:scale(0);}
      20%{opacity:1;transform:scale(1.2) translate(-10px,10px);}
      100%{opacity:0;transform:scale(1.5) translate(-30px,40px);}
    }
    @keyframes headSnap{
      0%{transform:rotate(0);}
      40%{transform:rotate(-40deg) translateX(-30px);}
      100%{transform:rotate(-40deg) translateX(-30px);}
    }
    @keyframes runAway{
      0%{transform:rotate(-40deg) translateX(-30px);opacity:1;}
      30%{transform:rotate(10deg) translateX(100px);}
      100%{transform:translateX(1000px);opacity:0;}
    }
    @keyframes walkIn{
      0%{transform:scale(0.1) translateY(100px);opacity:0;}
      100%{transform:scale(1) translateY(0);opacity:1;}
    }
    .animate-hand-action{animation:handSlap .4s ease-in-out forwards;}
    .animate-blood-spurt{animation:bloodSpurt .5s ease-out forwards;}
    .animate-head-snap{animation:headSnap .2s cubic-bezier(.175,.885,.32,1.275) forwards;}
    .animate-run-away{animation:runAway 1s ease-in forwards;}
    .animate-walk-in{animation:walkIn .5s ease-out forwards;}
    .wood-texture{
      background:#3e2723;
      background-image:repeating-linear-gradient(45deg,rgba(255,255,255,.05)0,rgba(255,255,255,.05)2px,transparent 2px,transparent 4px);
      box-shadow:0 -10px 30px rgba(0,0,0,.8);
    }
    .sidewalk-texture{
      background-color:#9ca3af;
      background-image:linear-gradient(90deg,rgba(0,0,0,.1)2px,transparent 2px),linear-gradient(rgba(0,0,0,.1)2px,transparent 2px);
      background-size:100px 100px,100px 100px;
    }
    .custom-scrollbar::-webkit-scrollbar{height:16px;}
    .custom-scrollbar::-webkit-scrollbar-track{background:#374151;border-top:2px solid #4b5563;}
    .custom-scrollbar::-webkit-scrollbar-thumb{background:#6b7280;border:3px solid #374151;border-radius:8px;}
    .custom-scrollbar::-webkit-scrollbar-thumb:hover{background:#9ca3af;}
  `;

  const generateAppearance = (filename) => {
    const lowerName = filename.toLowerCase();
    let gender = Math.random() > 0.5 ? "male" : "female";
    if (/(maria|ana|julia|carla|fernanda|patricia|amanda|bruna|jessica|camila|leticia)/.test(lowerName) || lowerName.endsWith("a.pdf")) gender = "female";
    if (/(joao|pedro|lucas|marcos|paulo|rafael|gabriel|felipe|bruno|thiago|rodrigo)/.test(lowerName) || lowerName.endsWith("o.pdf")) gender = "male";

    const skinTones = ["#f5d0b0", "#eac086", "#d2a679", "#c68642", "#8d5524", "#593c28"];
    const hairColors = ["#0f0f0f", "#3e2723", "#5d4037", "#eab308", "#9f1239", "#f5f5f5"];
    const shirtColors = ["#1d4ed8", "#b91c1c", "#047857", "#e11d48", "#7c3aed", "#111827", "#ffffff", "#fbbf24"];

    return {
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      filename,
      gender,
      skin: skinTones[Math.floor(Math.random() * skinTones.length)],
      hairColor: hairColors[Math.floor(Math.random() * hairColors.length)],
      shirtColor: shirtColors[Math.floor(Math.random() * shirtColors.length)],
      hairStyle: Math.floor(Math.random() * 4),
      glasses: Math.random() > 0.7,
      beard: gender === "male" && Math.random() > 0.6,
    };
  };

  useEffect(() => {
    localStorage.setItem("pdfQueueV12", JSON.stringify(queue));
  }, [queue]);

  const handleFileUpload = (e) => {
    if (!e.target.files) return;
    const files = Array.from(e.target.files);
    const newChars = files.map((file) => generateAppearance(file.name));
    setQueue((prev) => [...prev, ...newChars]);
    e.target.value = "";
    setTimeout(() => {
      if (queueContainerRef.current) queueContainerRef.current.scrollLeft = queueContainerRef.current.scrollWidth;
    }, 100);
  };

  const handleSelectChar = (char, index) => {
    if (activeChar) return;
    const newQueue = [...queue];
    newQueue.splice(index, 1);
    setQueue(newQueue);
    setActiveChar(char);
    setSlapState("idle");
  };

  const handleSlap = () => {
    if (slapState !== "idle") return;
    setSlapState("winding_up");
    setTimeout(() => {
      setSlapState("impact");
      setTimeout(() => {
        setSlapState("running");
        setTimeout(() => {
          setActiveChar(null);
          setSlapState("idle");
        }, 800);
      }, 300);
    }, 350);
  };

  const scrollQueue = (direction) => {
    if (queueContainerRef.current) {
      const amount = 400;
      queueContainerRef.current.scrollBy({
        left: direction === "left" ? -amount : amount,
        behavior: "smooth",
      });
    }
  };

  const exportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(queue));
    const a = document.createElement("a");
    a.href = dataStr;
    a.download = "fila_bonecos.json";
    a.click();
  };

  const importJSON = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const loaded = JSON.parse(ev.target.result);
        if (Array.isArray(loaded)) setQueue(loaded);
        else alert("JSON inválido!");
      } catch {
        alert("Erro ao ler JSON");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  return (
    <div className="h-screen w-full flex flex-col bg-sky-300 overflow-hidden font-sans select-none relative">
      <style>{styles}</style>
      <div className="bg-slate-900 text-white p-2 shadow-2xl z-50 flex justify-between items-center border-b-4 border-slate-700 h-[60px]">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-xl font-black text-red-500 tracking-wider">
            <Hand size={24} /> TAPÃO
          </div>
          <div className="flex items-center gap-1 bg-slate-800 px-2 py-1 rounded-lg border border-slate-600">
            <button onClick={() => setZoomLevel((z) => Math.max(z - 0.1, 0.4))} className="hover:bg-slate-700 p-1 rounded">
              <ZoomOut size={16} />
            </button>
            <span className="w-8 text-center font-bold text-yellow-400 text-xs">{Math.round(zoomLevel * 100)}%</span>
            <button onClick={() => setZoomLevel((z) => Math.min(z + 0.1, 1.5))} className="hover:bg-slate-700 p-1 rounded">
              <ZoomIn size={16} />
            </button>
          </div>
        </div>

        <div className="flex gap-2 items-center">
          <div className="flex bg-slate-800 rounded-lg p-1 border border-slate-600 mr-2">
            <button onClick={exportJSON} className="p-1 hover:bg-slate-700 rounded text-blue-400" title="Baixar">
              <Download size={20} />
            </button>
            <div className="w-px bg-slate-600 mx-1"></div>
            <label className="p-1 hover:bg-slate-700 rounded text-green-400 cursor-pointer" title="Carregar">
              <Upload size={20} />
              <input type="file" accept=".json" className="hidden" onChange={importJSON} />
            </label>
          </div>
          <input type="file" multiple accept=".pdf" className="hidden" ref={fileInputRef} onChange={handleFileUpload} />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg font-bold shadow-md active:scale-95 border-b-2 border-blue-800 text-sm"
          >
            <FileText size={16} /> ADICIONAR PDF
          </button>
          <button
            onClick={() => {
              if (confirm("Limpar toda a fila?")) {
                setQueue([]);
                setActiveChar(null);
              }
            }}
            className="p-2 bg-red-600 hover:bg-red-500 rounded-lg text-white border-b-2 border-red-800 active:scale-95"
            title="Limpar Tudo"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <div className="flex-1 relative overflow-hidden flex flex-col">
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-sky-400 to-sky-200">
          <div className="absolute top-20 left-20 w-32 h-12 bg-white/40 blur-xl rounded-full"></div>
          <div className="absolute bottom-[100px] left-0 right-0 h-64 flex items-end justify-center gap-8 opacity-60">
            <div className="w-24 h-48 bg-slate-600"></div>
            <div className="w-32 h-64 bg-slate-500"></div>
          </div>
        </div>

        <div className="absolute bottom-[50px] w-full h-[350px] z-10 flex flex-col pointer-events-auto">
          <div className="h-2 bg-gray-500 border-b-2 border-gray-600 w-full"></div>

          <div className="flex-1 sidewalk-texture relative border-t-4 border-gray-400 shadow-inner flex items-end">
            <button
              className="absolute left-4 top-1/2 -translate-y-1/2 z-50 bg-white/90 p-4 rounded-full shadow-2xl hover:bg-white hover:scale-110 transition-all border-4 border-slate-300 text-slate-700 active:scale-95"
              onClick={() => scrollQueue("left")}
            >
              <ChevronLeft size={40} strokeWidth={3} />
            </button>

            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 z-50 bg-white/90 p-4 rounded-full shadow-2xl hover:bg-white hover:scale-110 transition-all border-4 border-slate-300 text-slate-700 active:scale-95"
              onClick={() => scrollQueue("right")}
            >
              <ChevronRight size={40} strokeWidth={3} />
            </button>

            <div
              ref={queueContainerRef}
              className="w-full h-full overflow-x-auto overflow-y-hidden custom-scrollbar px-4 flex items-end pb-4 pt-24 scroll-smooth"
            >
              <div className="flex items-end gap-24 min-w-max ml-16 pr-32 h-full pt-32 relative">
                {queue.length === 0 && !activeChar && (
                  <div className="absolute left-1/2 top-20 -translate-x-1/2 bg-white/80 px-6 py-3 rounded-2xl shadow-xl text-center backdrop-blur border-2 border-white z-50">
                    <p className="font-black text-slate-700 text-lg uppercase">Fila Vazia</p>
                    <p className="text-slate-500 text-sm">Adicione arquivos!</p>
                  </div>
                )}

                {queue.map((char, index) => (
                  <Character key={char.id} char={char} size="md" zoom={zoomLevel} onClick={() => handleSelectChar(char, index)} />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="absolute top-0 w-full h-full pointer-events-none z-20 flex items-center justify-center">
          {activeChar && (
            <div className="pointer-events-auto relative mt-20">
              {(slapState === "winding_up" || slapState === "impact") && (
                <div className="animate-hand-action absolute top-[-100px] right-[-300px] w-[600px] h-[600px] z-[100]">
                  <HandImage />
                </div>
              )}

              <Character char={activeChar} size="xl" state={slapState} onClick={handleSlap} />
            </div>
          )}
        </div>

        <div className="absolute bottom-0 w-full h-[50px] wood-texture z-30 flex items-center justify-center border-t-[8px] border-[#271c19] shadow-2xl">
          <div className="bg-[#f59e0b] px-6 py-1 rounded shadow-lg border-b-4 border-[#b45309] transform -rotate-1">
            <h2 className="text-lg font-black text-[#451a03] uppercase tracking-widest">BALCÃO</h2>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
