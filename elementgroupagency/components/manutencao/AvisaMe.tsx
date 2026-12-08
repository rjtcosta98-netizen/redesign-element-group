'use client'
import { useState } from 'react'
import Turnstile from '@/components/ui/Turnstile'
import { useTurnstileGate } from '@/components/ui/useTurnstileGate'

// Mesma porta que a newsletter do blog (components/blog/NewsletterSignup.tsx):
// /api/subscribe com source 'newsletter', a origem que já se sabe que a
// política da tabela `subscribers` aceita.
export default function AvisaMe() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle')
  const [error, setError] = useState('')
  const gate = useTurnstileGate(async (_dados: null, token: string) => {
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source: 'newsletter', consent: true, cfToken: token }),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok) {
        setError(json.error || 'Algo correu mal. Tenta de novo.')
        setStatus('error')
        return
      }
      setStatus('done')
    } catch {
      setError('Sem ligação. Tenta de novo.')
      setStatus('error')
    }
  })

  function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!email.includes('@')) return
    setError('')
    if (gate.submeter(null) === 'nao-pronto') {
      setError('Verificação de segurança ainda a carregar. Tenta outra vez daqui a um momento.')
      setStatus('error')
      return
    }
    setStatus('loading')
  }

  if (status === 'done') {
    return (
      <p role="status" className="mt-[clamp(12px,2.4dvh,20px)] text-[15px] text-accent sm:mt-[clamp(18px,3.2dvh,36px)] sm:text-[17px]">
        Combinado. Vais ser dos primeiros a saber quando abrirmos.
      </p>
    )
  }

  return (
    <form onSubmit={submit} className="mt-[clamp(12px,2.4dvh,20px)] w-full max-w-[560px] text-left sm:mt-[clamp(18px,3.2dvh,36px)]">
      <Turnstile ref={gate.ref} onToken={gate.receberToken} onExpire={gate.limparToken}
        onError={() => { if (gate.cancelarPendente()) { setError('Verificação de segurança falhou. Recarrega a página.'); setStatus('error') } }} />
      <div className="mnt-cta flex items-center gap-1.5 rounded-pill bg-[#04060B]/80 p-[5px] sm:gap-2 sm:p-[6px]">
        <label htmlFor="avisa-email" className="sr-only">Email</label>
        <input id="avisa-email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="O teu email"
          className="min-w-0 flex-1 bg-transparent pl-3.5 text-[16px] text-white placeholder-dark outline-none sm:pl-5 sm:text-[17px]" />
        <button type="submit" disabled={status === 'loading'}
          className="min-h-[46px] shrink-0 rounded-pill bg-gradient-to-b from-white to-[#D6E5F5] px-[18px] text-[15px] font-semibold text-[#04060B] transition-shadow hover:shadow-[0_0_24px_rgba(127,168,217,0.6)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-60 sm:min-h-[48px] sm:px-[26px] sm:text-[16px]">
          {status === 'loading' ? 'A enviar…' : 'Quero entrar primeiro'}
        </button>
      </div>
      <p className="mt-2.5 text-center text-[13px] leading-[1.45] text-[#D8E6F5] sm:mt-3.5 sm:text-[15px]">
        Os primeiros inscritos recebem um diagnóstico gratuito: onde a IA pode vender e poupar tempo no teu negócio.
      </p>
      <label className="mt-2 flex cursor-pointer items-start gap-2.5 text-[12px] leading-[1.45] text-dark sm:mt-2.5 sm:justify-center sm:text-[13px]">
        <input type="checkbox" required className="peer sr-only" />
        <span aria-hidden className="mt-px grid h-4 w-4 shrink-0 place-items-center rounded-[5px] border border-white/25 bg-white/[0.04] text-transparent transition-colors peer-checked:border-accent peer-checked:bg-accent peer-checked:text-black peer-focus-visible:ring-2 peer-focus-visible:ring-accent peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-bg">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5 9-10" /></svg>
        </span>
        <span>Aceito receber o aviso de lançamento e a newsletter, nos termos da{' '}
          <a href="/politica-de-privacidade" target="_blank" rel="noopener noreferrer" className="text-white underline underline-offset-4 hover:text-accent">Política de Privacidade</a>.</span>
      </label>
      {status === 'error' && <p role="alert" className="mt-2 text-center text-[12px] text-[#ff9a9a]">{error}</p>}
    </form>
  )
}
