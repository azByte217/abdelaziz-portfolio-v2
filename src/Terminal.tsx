import { useEffect, useRef, useState } from 'react'
import { expertise, journey } from './data'

// Pure simulation: input is only matched against this lookup table.
const commands: Record<string, string> = {
  help: 'Commands: whoami, skills, roadmap, scan, contact, clear',
  whoami: 'Abdelaziz Ashraf Ibrahim\nAspiring penetration tester',
  skills: expertise.map(e => '• ' + e[0]).join('\n'),
  roadmap: journey.map((j, i) => `${i + 1}. ${j[0]}`).join('\n'),
  scan: '[simulation] no real network is touched\ncuriosity      [##########] open\npractice       [##########] running\npermission     required',
  contact: 'Scroll down to the contact section.',
}

export default function Terminal() {
  const [log, setLog] = useState<[string, string][]>([['help', commands.help]])
  const [value, setValue] = useState('')
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => { box.current?.scrollTo(0, box.current.scrollHeight) }, [log])
  const run = (raw: string) => {
    const c = raw.trim().toLowerCase()
    if (!c) return
    setValue('')
    setLog(l => c === 'clear' ? [] : [...l, [c, Object.hasOwn(commands, c) ? commands[c] : 'Unknown command. Type help.']])
  }
  return (
    <div className="border border-neon/30 bg-coal font-mono text-sm shadow-[0_0_80px_-30px_#B6FF00]">
      <p className="border-b border-white/10 px-4 py-3 text-white/60">visitor@abdelaziz (simulated terminal)</p>
      <div ref={box} aria-live="polite" className="h-72 overflow-y-auto p-4">
        {log.map(([c, out], i) => <div key={i} className="mb-3"><p className="text-neon">$ {c}</p><p className="whitespace-pre-wrap text-white/80">{out}</p></div>)}
      </div>
      <form className="flex gap-2 border-t border-white/10 p-4" onSubmit={e => { e.preventDefault(); run(value) }}>
        <span aria-hidden className="text-neon">$</span>
        <input aria-label="Terminal command" placeholder="type a command" maxLength={40} autoComplete="off" autoCapitalize="off" value={value} onChange={e => setValue(e.target.value)} className="min-w-0 flex-1 bg-transparent outline-none focus-visible:ring-1 ring-neon" />
      </form>
      <div className="flex flex-wrap gap-2 px-4 pb-4">
        {Object.keys(commands).map(c => <button key={c} onClick={() => run(c)} className="border border-white/15 px-3 py-1 hover:border-neon hover:text-neon">{c}</button>)}
      </div>
    </div>
  )
}
