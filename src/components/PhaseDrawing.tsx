import type { ReactNode } from "react";

/** One house on one slope, drawn five times. Each drawing knows more than the one before. */
const drawings: Record<string, ReactNode> = {
  "01": (
    <g strokeWidth={0.8} opacity={0.75}>
      <path d="M14 128C50 124 84 142 118 156S168 176 188 178" />
      <path d="M12 131C46 126 88 146 120 159S164 173 190 181" />
      <path d="M62 128C61 108 63 92 62 76C90 74 118 77 146 75C147 98 145 120 147 162" />
      <path d="M58 80C88 76 122 79 152 73" />
      <path d="M64 126L63 73M144 78L146 160M60 74L104 56L150 77M66 72L108 53" />
      <path d="M160 40a14 14 0 1 1-1 1M156 38a15 15 0 1 0 6 2" />
      <path d="M40 122C34 108 30 96 38 88C48 82 52 98 44 120" />
    </g>
  ),
  "02": (
    <g strokeWidth={1}>
      <path d="M12 130L188 180" />
      <path d="M62 144V78H146V168" />
      <path d="M62 78L84 62H168L146 78M168 62V174" />
      <path d="M146 88L168 72M146 98L168 82M146 108L168 92M146 118L168 102M146 128L168 112M146 138L168 122M146 148L168 132M146 158L168 142" strokeWidth={0.6} />
      <path d="M62 111H146" strokeDasharray="3 3" strokeWidth={0.6} />
    </g>
  ),
  "03": (
    <g strokeWidth={1}>
      <path d="M12 128C44 128 60 142 84 150S156 172 188 180" strokeWidth={1.4} />
      <path d="M62 114V72H152V114Z" strokeWidth={3.5} className="fill-white" />
      <path d="M86 114H146V162H86Z" strokeWidth={3.5} className="fill-white" />
      <path d="M56 72L158 56V72" strokeWidth={3} />
      <path d="M96 162V152H104V142H112V132H120V122H128V114" strokeWidth={0.8} />
      <path d="M166 72H184M166 114H184M166 162H184" strokeWidth={0.6} />
    </g>
  ),
  "04": (
    <g strokeWidth={1}>
      <path d="M30 60L170 34V52L88 67V176H30Z" strokeWidth={1.6} />
      <path d="M44 74V176M52 72V176M74 69V176M80 68V176" />
      <path d="M44 74L170 50M42 66L168 42" strokeWidth={0.7} />
      <path d="M52 80l22 10M52 92l22 10M52 104l22 10M52 116l22 10M52 128l22 10M52 140l22 10M52 152l22 10M52 164l22 10" strokeWidth={0.5} />
      <path d="M92 90H132M92 112H132M92 134H132M84 90l8 0M77 112h15M63 134h29" strokeWidth={0.6} />
      <circle cx={84} cy={90} r={1.6} className="fill-ink" />
      <circle cx={77} cy={112} r={1.6} className="fill-ink" />
      <circle cx={63} cy={134} r={1.6} className="fill-ink" />
    </g>
  ),
  "05": (
    <g strokeWidth={1}>
      <path d="M12 128C44 128 60 142 84 150S156 172 188 180V188H12Z" className="fill-ash" strokeWidth={1.4} />
      <path d="M86 114H146V168L86 151Z" className="fill-stone" />
      <path d="M94 114V153M102 114V156M110 114V158M118 114V160M126 114V163M134 114V165" stroke="#fff" strokeWidth={0.6} />
      <path d="M56 114V72L158 56V114Z" className="fill-white" strokeWidth={1.6} />
      <path d="M66 80L142 69V106H66Z" className="fill-ink" />
      <path d="M92 76.5V106M118 72.5V106" stroke="#fff" strokeWidth={0.8} />
      <path d="M176 176V120M28 128V78" />
      <circle cx={176} cy={112} r={12} className="fill-mist" />
      <circle cx={28} cy={72} r={16} className="fill-mist" />
    </g>
  ),
};

export const PhaseDrawing = ({ n, title }: { n: string; title: string }) => (
  <svg role="img" aria-label={title} viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" className="phase-drawing size-full">
    {drawings[n]}
  </svg>
);
