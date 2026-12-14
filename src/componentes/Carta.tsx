export function Carta() {
  return <div className="carta" aria-hidden="true">
    <svg viewBox="0 0 540 420" fill="none" focusable="false">
      <defs>
        <pattern id="trama-carta" width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M0 10 10 0" stroke="#b2c4ff" strokeWidth="1" opacity=".52" />
        </pattern>
      </defs>
      <path d="M0 312h540M0 87h540M101 0v420m348-420v420" stroke="#6d8aef" opacity=".52" />
      <path d="M15 38h39m-18-19v38M482 382h39m-18-19v38" stroke="#c7d3ff" strokeWidth="1.5" />
      <path d="M44 243a101 101 0 0 1 101-101v101Z" fill="url(#trama-carta)" />
      <path d="M418 280h90v90h-90z" fill="#ff917e" />
      <path d="M407 268h89v91h-89z" stroke="#14224b" strokeWidth="1.5" />
      <g transform="rotate(-13 248 218)">
        <path d="M129 100h212v253H129z" fill="#a7baff" stroke="#192d85" strokeWidth="2" />
        <path d="M146 121h173M146 331h173" stroke="#4868da" strokeWidth="2" />
        <path d="M169 107v239m134-239v239" stroke="#7591f5" />
      </g>
      <g transform="rotate(11 274 212)">
        <path d="M182 56h165l51 51v265H182z" fill="#112679" opacity=".76" transform="translate(10 12)" />
        <path d="M182 56h165l51 51v265H182z" fill="#fffeff" stroke="#152965" strokeWidth="2" />
        <path d="M347 56v51h51" fill="#dce5ff" stroke="#152965" strokeWidth="2" strokeLinejoin="round" />
        <path d="M210 91h78" stroke="#244cd1" strokeWidth="8" strokeLinecap="square" />
        <path d="M210 126h155m-155 18h125m-125 18h150" stroke="#7485af" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M203 195h169v45H203z" fill="#ffb4a6" />
        <path d="M214 208h145m-145 17h110" stroke="#542850" strokeWidth="4" strokeLinecap="round" />
        <path d="M210 261h153m-153 19h134m-134 18h149m-149 18h95" stroke="#7485af" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M210 345h53" stroke="#244cd1" strokeWidth="3.5" />
      </g>
      <path d="M73 318h49v44H73z" fill="#1b3ba9" stroke="#adc2ff" strokeWidth="1.5" />
      <path d="M85 333v-5h6m14 0h6v5m0 13v5h-6m-14 0h-6v-5m7-6h12" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      <path d="M434 127c19-4 31-16 38-32m-24 0 25-4 3 25" stroke="#ffb4a6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </div>
}
