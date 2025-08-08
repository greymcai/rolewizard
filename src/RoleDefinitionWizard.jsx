import React, { useState, useMemo } from 'react'

const THEME_CATALOG = [
  { id: 'marketing', label: 'Marketing', description: 'Brand growth, campaigns, audience, analytics.' },
  { id: 'development', label: 'Development', description: 'Architecture, coding, testing, DevOps.' },
  { id: 'writing', label: 'Writing', description: 'Storytelling, docs, copywriting, editing.' },
  { id: 'business', label: 'Business Strategy', description: 'Strategy, ops, go-to-market.' },
  { id: 'creative', label: 'Creative', description: 'Design, media, ideation.' },
  { id: 'research', label: 'Research', description: 'Analysis, experiments, synthesis.' },
  { id: 'personal', label: 'Personal Development', description: 'Coaching, habits, skills.' },
]

const cn = (...xs) => xs.filter(Boolean).join(' ')

function ThemeSelection({ value, onChange, onNext }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Choose a Theme</h2>
          <p className="text-sm text-gray-500 mt-1">Pick the domain that best matches your role.</p>
        </div>
        <div className="text-sm text-gray-400">Step 1 of 5</div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {THEME_CATALOG.map(t => (
          <button key={t.id} onClick={() => onChange(t.id)}
            className={cn('text-left p-4 rounded-2xl shadow-sm border transition-all hover:-translate-y-1',
              value===t.id ? 'ring-2 ring-offset-2 ring-blue-300 border-blue-500 bg-gradient-to-tr from-white to-blue-50' : 'border-gray-200 bg-white')}>
            <div className="font-semibold text-lg">{t.label}</div>
            <div className="text-sm text-gray-500 mt-1">{t.description}</div>
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-500">Themes tune vocabulary, tools, and methodology.</div>
        <button disabled={!value} onClick={onNext}
          className={cn('px-5 py-2 rounded-xl font-medium', value ? 'bg-blue-600 text-white shadow hover:bg-blue-700' : 'bg-gray-300 text-gray-600 cursor-not-allowed')}>
          Continue
        </button>
      </div>
    </div>
  )
}

function Spec({ spec, onChange, onBack, onNext }) {
  const errors = {}
  if (!spec.title || spec.title.trim().length < 3) errors.title = '3+ chars'
  if (!spec.expertise || spec.expertise < 1) errors.expertise = '1-10'
  if (!Number.isFinite(spec.years)) errors.years = 'required'

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Role Specification</h2>
        <div className="text-sm text-gray-400">Step 2 of 5</div>
      </div>

      <label className="block">
        <div className="text-sm font-medium text-gray-700">Role Title</div>
        <input className="mt-1 w-full rounded-xl border-gray-200 shadow-sm p-3"
          value={spec.title} onChange={e=>onChange({...spec, title:e.target.value})} placeholder="e.g. Senior Growth Engineer"/>
        {errors.title && <div className="text-xs text-red-500 mt-1">{errors.title}</div>}
      </label>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <label className="block">
          <div className="text-sm font-medium text-gray-700">Expertise (1-10)</div>
          <input type="number" min={1} max={10} className="mt-1 w-full rounded-xl border-gray-200 shadow-sm p-3"
            value={spec.expertise} onChange={e=>onChange({...spec, expertise:Number(e.target.value)})}/>
          {errors.expertise && <div className="text-xs text-red-500 mt-1">{errors.expertise}</div>}
        </label>
        <label className="block">
          <div className="text-sm font-medium text-gray-700">Years</div>
          <input type="number" min={0} className="mt-1 w-full rounded-xl border-gray-200 shadow-sm p-3"
            value={spec.years} onChange={e=>onChange({...spec, years:Number(e.target.value)})}/>
          {errors.years && <div className="text-xs text-red-500 mt-1">{errors.years}</div>}
        </label>
        <label className="block">
          <div className="text-sm font-medium text-gray-700">Style</div>
          <select className="mt-1 w-full rounded-xl border-gray-200 shadow-sm p-3"
            value={spec.style} onChange={e=>onChange({...spec, style:e.target.value})}>
            <option value="concise">Concise</option>
            <option value="narrative">Narrative</option>
            <option value="technical">Technical</option>
            <option value="coaching">Coaching</option>
          </select>
        </label>
      </div>

      <label className="block">
        <div className="text-sm font-medium text-gray-700">Focus</div>
        <textarea rows={4} className="mt-1 w-full rounded-xl border-gray-200 shadow-sm p-3"
          value={spec.focus} onChange={e=>onChange({...spec, focus:e.target.value})} placeholder="3–6 bullet-like phrases"/>
      </label>

      <label className="block">
        <div className="text-sm font-medium text-gray-700">Tools (comma-separated)</div>
        <input className="mt-1 w-full rounded-xl border-gray-200 shadow-sm p-3"
          value={spec.tools} onChange={e=>onChange({...spec, tools:e.target.value})} placeholder="React, Next.js, GA4, HubSpot"/>
      </label>

      <div className="flex items-center justify-between">
        <button onClick={onBack} className="px-4 py-2 rounded-xl border">Back</button>
        <button onClick={onNext} disabled={Object.keys(errors).length>0}
          className={cn('px-5 py-2 rounded-xl font-medium', Object.keys(errors).length? 'bg-gray-300 text-gray-600 cursor-not-allowed':'bg-blue-600 text-white shadow hover:bg-blue-700')}>
          Continue
        </button>
      </div>
    </div>
  )
}

function generateRole(themeLabel, spec, hints={}){
  const tools = spec.tools? spec.tools.split(',').map(s=>s.trim()).filter(Boolean):[]
  return [
    `Role: ${spec.title || themeLabel+' Specialist'}`,
    `Domain: ${themeLabel}`,
    `Expertise: ${spec.expertise}/10 — ${spec.years} years`,
    `Style: ${spec.style}`,
    spec.focus && `Primary Focus: ${spec.focus}`,
    tools.length && `Tools: ${tools.join(', ')}`,
    `Behavior: ${hints.behavior || 'meticulous, evidence-driven, pragmatic'}.`,
    `Personality: ${hints.personality || 'calmly confident with friendly wit'}.`,
    `Methods: ${hints.methods || 'lean experiments, A/B tests, reproducible research'}.`,
    `Constraints: Keep outputs concise and actionable. Include rationale, risks, and a checklist for plans.`
  ].filter(Boolean).join('\n')
}

function Generator({ theme, spec, onBack, onNext, onUpdate }){
  const themeLabel = useMemo(()=>THEME_CATALOG.find(t=>t.id===theme)?.label || 'General',[theme])
  const [hints, setHints] = useState({behavior:'', personality:'', methods:''})
  const [out, setOut] = useState('')
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Role Generation</h2>
        <div className="text-sm text-gray-400">Step 3 of 5</div>
      </div>

      <div className="grid gap-3">
        <input className="rounded-xl border p-3" placeholder="Behavior (optional)"
          value={hints.behavior} onChange={e=>setHints({...hints, behavior:e.target.value})}/>
        <input className="rounded-xl border p-3" placeholder="Personality (optional)"
          value={hints.personality} onChange={e=>setHints({...hints, personality:e.target.value})}/>
        <input className="rounded-xl border p-3" placeholder="Methods (optional)"
          value={hints.methods} onChange={e=>setHints({...hints, methods:e.target.value})}/>

        <div className="flex gap-2">
          <button onClick={()=>{ const g = generateRole(themeLabel, spec, hints); setOut(g); onUpdate(g);}}
            className="px-4 py-2 rounded-xl bg-green-600 text-white">Generate Role</button>
          <button onClick={()=>{ setHints({behavior:'', personality:'', methods:''}); setOut(''); onUpdate('');}}
            className="px-4 py-2 rounded-xl border">Reset</button>
        </div>

        <div>
          <div className="text-sm font-medium text-gray-700">Generated</div>
          <pre className="mt-2 p-4 rounded-xl bg-gray-50 border overflow-auto text-sm" style={{whiteSpace:'pre-wrap'}}>{out}</pre>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <button onClick={onBack} className="px-4 py-2 rounded-xl border">Back</button>
        <button disabled={!out} onClick={()=>onNext(out)}
          className={cn('px-5 py-2 rounded-xl font-medium', out? 'bg-blue-600 text-white':'bg-gray-300 text-gray-600 cursor-not-allowed')}>
          Continue
        </button>
      </div>
    </div>
  )
}

function Preview({ raw, onBack, onNext, onUpdate }){
  const [draft, setDraft] = useState(raw||'')
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Preview & Refinement</h2>
        <div className="text-sm text-gray-400">Step 4 of 5</div>
      </div>
      <textarea rows={12} className="w-full rounded-xl border p-4 font-mono text-sm"
        value={draft} onChange={e=>setDraft(e.target.value)} />
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="px-4 py-2 rounded-xl border">Back</button>
        <div className="flex gap-2">
          <button onClick={()=>setDraft(raw)} className="px-4 py-2 rounded-xl border">Revert</button>
          <button onClick={()=>{ onUpdate(draft); onNext(); }} className="px-5 py-2 rounded-xl bg-blue-600 text-white">Accept & Continue</button>
        </div>
      </div>
    </div>
  )
}

function Export({ text }){
  const copy = () => { navigator.clipboard && navigator.clipboard.writeText(text); alert('Copied!') }
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Export</h2>
        <div className="text-sm text-gray-400">Step 5 of 5</div>
      </div>
      <pre className="p-4 rounded-xl bg-white border text-sm overflow-auto" style={{whiteSpace:'pre-wrap'}}>{text}</pre>
      <div className="grid sm:grid-cols-3 gap-3">
        <button onClick={copy} className="px-4 py-2 rounded-xl border">Copy Text</button>
        <button onClick={()=>{ navigator.clipboard && navigator.writeText(JSON.stringify({role:text},null,2)); alert('Copied JSON'); }} className="px-4 py-2 rounded-xl border">Copy JSON</button>
        <a href={`data:text/plain;charset=utf-8,${encodeURIComponent(text)}`} download={`role_definition.txt`} className="px-4 py-2 rounded-xl border text-center">Download .txt</a>
      </div>
    </div>
  )
}

export default function RoleDefinitionWizard(){
  const [step, setStep] = useState(1)
  const [theme, setTheme] = useState(null)
  const [spec, setSpec] = useState({ title:'', expertise:5, years:3, style:'concise', focus:'', tools:'' })
  const [gen, setGen] = useState('')

  return (
    <div className="min-h-[80vh] max-w-4xl w-full">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold shadow-lg">RD</div>
        <div>
          <div className="text-lg font-semibold">Role Definition Wizard</div>
          <div className="text-sm text-gray-500">Create deep, unique role definitions for AI prompts</div>
        </div>
        <div className="ml-auto text-sm text-gray-500">Progress: {step}/5</div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6">
        <div className="mb-6">
          <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
            <div className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all" style={{ width: `${(step/5)*100}%` }} />
          </div>
        </div>

        <div className="min-h-[320px]">
          {step===1 && <ThemeSelection value={theme} onChange={setTheme} onNext={()=>setStep(2)} />}
          {step===2 && <Spec spec={spec} onChange={setSpec} onBack={()=>setStep(1)} onNext={()=>setStep(3)} />}
          {step===3 && <Generator theme={theme} spec={spec} onBack={()=>setStep(2)} onNext={()=>setStep(4)} onUpdate={setGen} />}
          {step===4 && <Preview raw={gen} onBack={()=>setStep(3)} onNext={()=>setStep(5)} onUpdate={setGen} />}
          {step===5 && <Export text={gen} />}
        </div>
      </div>

      <div className="mt-6 text-xs text-gray-400">GitHub Actions auto-deploy. Set Pages → Source to “GitHub Actions”.</div>
    </div>
  )
}
