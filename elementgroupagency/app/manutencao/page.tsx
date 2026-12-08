import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import AvisaMe from '@/components/manutencao/AvisaMe'
import { COMPANY, LEGAL_LINKS } from '@/lib/company'

// Página que o middleware mostra em todo o site enquanto MANUTENCAO = true.
export const metadata: Metadata = {
  title: 'Element Group: a nova era está a chegar',
  description:
    'A Element Group está a preparar software, APIs e apps com IA que vendem, respondem e faturam por ti. Entra na lista de acesso antecipado.',
  robots: { index: false, follow: false },
}

// Rede neural do fundo: metade direita, espelhada para a esquerda com <use>.
const ARESTAS =
  'M820,120L960,80 M960,80L1110,150 M1110,150L1280,90 M1280,90L1390,210 M820,120L900,240 M960,80L900,240 M1110,150L1040,300 M900,240L1040,300 M1040,300L1200,270 M1110,150L1200,270 M1280,90L1200,270 M1200,270L1390,210 M1200,270L1340,360 M1390,210L1340,360 M900,240L760,380 M760,380L980,430 M1040,300L980,430 M1040,300L1130,460 M980,430L1130,460 M1130,460L1200,270 M1130,460L1290,520 M1340,360L1290,520 M980,430L860,560 M760,380L860,560 M860,560L1020,610 M1020,610L1130,460 M1020,610L1180,660 M1180,660L1290,520 M1290,520L1360,700 M1180,660L1360,700 M1020,610L940,780 M940,780L1100,820 M1100,820L1180,660 M1100,820L1260,840 M1260,840L1360,700 M860,560L940,780'
const SINAIS: [string, number][] = [
  ['M760,380L980,430', 0], ['M980,430L1130,460', 0.6], ['M1130,460L1290,520', 1.2], ['M900,240L1040,300', 1.8],
  ['M1040,300L1200,270', 2.4], ['M1200,270L1340,360', 3], ['M1020,610L1180,660', 0.9], ['M1180,660L1290,520', 1.5],
  ['M1110,150L1200,270', 2.1], ['M860,560L1020,610', 3.3],
]
const NOS = [
  [820, 120], [960, 80], [1110, 150], [1280, 90], [1390, 210], [900, 240], [1340, 360], [980, 430],
  [860, 560], [1020, 610], [1360, 700], [940, 780], [1100, 820], [1260, 840], [760, 380],
]
const CENTRAIS = [[1040, 300, 0], [1130, 460, 0.7], [1200, 270, 1.4], [1290, 520, 2.1], [1180, 660, 1]]
// Só em nós entre y=250 e y=550: o slice corta o topo e o fundo do viewBox em ecrãs largos e baixos.
const ETIQUETAS: [number, number, string, 'start' | 'end'][] = [
  [1214, 258, 'agente.vendas', 'start'], [1142, 485, 'app.reservas', 'start'], [1300, 545, 'faturação', 'start'],
  [226, 258, 'agente.suporte', 'end'], [298, 485, 'app.loja', 'end'], [140, 545, 'api/pagamentos', 'end'],
]
const VERBOS = ['vendem', 'respondem', 'faturam', 'trabalham']
const BENEFICIOS = [
  ['24/7', 'a vender, mesmo de madrugada', 'a vender'],
  ['<5 s', 'para responder a cada cliente', 'para responder'],
  ['0', 'tarefas repetidas feitas à mão', 'tarefas à mão'],
]
const CONTACTO = 'text-white/80 underline-offset-4 hover:text-white hover:underline'
const LEGAL = 'mr-3 inline-block hover:text-white sm:mr-0'

function Rede() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      className="mnt-rede pointer-events-none absolute inset-0 h-full w-full"
    >
      <defs>
        <g id="mnt-rede">
          <path d={ARESTAS} fill="none" stroke="rgb(127 168 217 / 0.22)" strokeWidth={1} />
          <g fill="none" stroke="#BCD6F0" strokeWidth={2} strokeLinecap="round">
            {SINAIS.map(([d, atraso]) => (
              <path key={d} d={d} pathLength={1} className="mnt-sinal" style={{ animationDelay: `${atraso}s` }} />
            ))}
          </g>
          <g fill="#7FA8D9" opacity={0.85}>
            {NOS.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={2.5} />)}
          </g>
          <g fill="none" stroke="#BCD6F0" strokeWidth={1}>
            {CENTRAIS.map(([x, y, atraso]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r={4} className="mnt-onda" style={{ animationDelay: `${atraso}s` }} />
            ))}
          </g>
          <g fill="#FFFFFF">
            {CENTRAIS.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={4} />)}
          </g>
        </g>
      </defs>
      <use href="#mnt-rede" />
      <use href="#mnt-rede" transform="translate(1440 0) scale(-1 1)" />
      <g
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
        fontSize={12}
        fill="#8D8F96"
        stroke="#04060B"
        strokeWidth={5}
        strokeLinejoin="round"
        paintOrder="stroke"
      >
        {ETIQUETAS.map(([x, y, texto, ancora]) => (
          <text key={texto} x={x} y={y} textAnchor={ancora}>{texto}</text>
        ))}
      </g>
    </svg>
  )
}

export default function Manutencao() {
  return (
    <div className="relative flex min-h-[100dvh] flex-col overflow-hidden bg-[#04060B] px-5 sm:px-[clamp(20px,6vw,88px)]">
      <Rede />
      <div
        aria-hidden
        className="mnt-feixe pointer-events-none absolute inset-x-[-30%] top-[34%] -mt-[150px] h-[300px] sm:inset-x-[10%] sm:top-[44%] sm:-mt-[170px] sm:h-[340px]"
        style={{ background: 'radial-gradient(ellipse 50% 50% at 50% 50%, rgb(79 127 184 / 0.30), rgb(47 79 122 / 0.10) 45%, transparent 70%)' }}
      />

      <header className="relative flex items-center justify-between py-[clamp(12px,2.4dvh,20px)] sm:py-[clamp(14px,2.8dvh,26px)]">
        <span className="flex items-center gap-2.5">
          <Image src="/web-app-manifest-512x512.png" alt="" width={32} height={32} className="h-7 w-7 sm:h-8 sm:w-8" priority />
          <span className="font-heading text-[17px] font-semibold leading-none tracking-[-0.03em] sm:text-[19px]">
            Element<span className="font-normal text-white/55"> Group</span>
          </span>
        </span>
        <p className="flex items-center gap-2.5 text-[13px] text-muted sm:gap-3 sm:text-[14px]">
          <span><span className="hidden sm:inline">Versão </span>2.0 em treino</span>
          <span aria-hidden className="relative h-[3px] w-10 overflow-hidden rounded-full bg-white/10 sm:w-[72px]">
            <span className="mnt-carga absolute inset-y-0 w-[40%] rounded-full bg-accent" />
          </span>
        </p>
      </header>

      <main className="relative flex flex-1 flex-col items-center justify-center pb-2.5 text-center sm:pb-2">
        <p className="inline-flex items-center gap-2 rounded-full border border-[#BCD6F0]/20 bg-accent/[0.08] py-1.5 pl-2.5 pr-3.5 text-[13px] text-[#D8E6F5] sm:gap-2.5 sm:pl-3 sm:pr-4 sm:text-[14px]">
          <span aria-hidden className="mnt-pulso h-2 w-2 rounded-full bg-[#86D9AE] shadow-[0_0_12px_#86D9AE]" />
          Acesso antecipado aberto
        </p>
        <h1 className="mnt-era mt-[clamp(8px,1.6dvh,14px)] px-[0.04em] font-display text-[clamp(64px,min(31vw,13dvh),124px)] font-bold leading-[0.84] tracking-[-0.06em] sm:mt-[clamp(10px,2vh,22px)] sm:text-[clamp(120px,min(17vw,24dvh),260px)] sm:leading-[0.86]">
          Nova <br className="sm:hidden" />era.
        </h1>
        <p className="mt-[clamp(10px,2dvh,18px)] text-[clamp(16px,2.6dvh,21px)] font-medium leading-[1.3] tracking-[-0.02em] sm:mt-[clamp(12px,2.4dvh,28px)] sm:max-w-[30ch] sm:text-[clamp(22px,min(2.3vw,4.4dvh),34px)] sm:leading-[1.25]">
          Software, APIs e apps com IA que{' '}
          <span className="sr-only">vendem, respondem, faturam e trabalham</span>
          <span aria-hidden className="inline-grid justify-items-start text-[#BCD6F0]">
            {VERBOS.map((v, i) => (
              <span key={v} className="mnt-verbo" style={{ animationDelay: `${i * 2.5}s` }}>{v}</span>
            ))}
          </span>{' '}
          por ti, 24 horas por dia.
        </p>
        <AvisaMe />
      </main>

      <section
        aria-label="O que vem aí"
        className="relative grid grid-cols-3 gap-3 border-t border-white/[0.08] py-[clamp(8px,1.6dvh,14px)] text-center sm:gap-8 sm:py-[clamp(10px,2dvh,18px)] sm:text-left xl:grid-cols-[repeat(3,minmax(0,1fr))_auto]"
      >
        {BENEFICIOS.map(([valor, texto, curto]) => (
          <p key={valor} className="sm:flex sm:items-baseline sm:gap-3">
            <span className="block whitespace-nowrap font-display text-[24px] font-medium leading-[1.1] tracking-[-0.03em] sm:text-[34px]">{valor}</span>
            <span className="mt-0.5 block text-[12px] leading-[1.35] text-muted sm:mt-0 sm:text-[14px]">
              <span className="sm:hidden">{curto}</span>
              <span className="hidden sm:inline">{texto}</span>
            </span>
          </p>
        ))}
        <p className="hidden flex-wrap items-center justify-end gap-x-5 gap-y-1 text-[15px] font-medium text-dark xl:flex">
          <span className="w-full text-right font-mono text-[12px] font-normal">Construído com</span>
          <span>Claude</span><span>Stripe</span><span>Supabase</span><span>Next.js</span><span>Cloudflare</span>
        </p>
      </section>

      <footer className="relative flex flex-col gap-1.5 pb-[clamp(10px,2dvh,16px)] text-[12px] text-dark sm:gap-2 sm:pb-[clamp(12px,2dvh,18px)]">
        {/* No telemóvel, contacto e links legais correm na mesma linha para caber sem scroll. */}
        <div className="leading-[1.7] sm:flex sm:flex-wrap sm:items-center sm:justify-between sm:gap-x-6 sm:gap-y-2 sm:leading-normal">
          <p className="mr-3 inline sm:mr-0 sm:block">
            <span className="hidden sm:inline">Precisas de nós já? </span>
            <a href={`mailto:${COMPANY.email}`} className={CONTACTO}>
              <span className="sm:hidden">Email</span><span className="hidden sm:inline">{COMPANY.email}</span>
            </a>
            {' '}ou{' '}
            <a href={COMPANY.whatsapp} target="_blank" rel="noopener noreferrer" className={CONTACTO}>WhatsApp</a>
          </p>
          <nav aria-label="Informação legal" className="inline sm:flex sm:flex-wrap sm:gap-x-5 sm:gap-y-1.5">
            <Link href="/politica-de-privacidade" className={LEGAL}>Privacidade</Link>
            <Link href="/politica-de-cookies" className={LEGAL}>Cookies</Link>
            <Link href="/termos-e-condicoes" className={LEGAL}>Termos</Link>
            <Link href="/resolucao-de-litigios" className={LEGAL}><span className="hidden sm:inline">Resolução de </span>Litígios</Link>
            <a href={LEGAL_LINKS.livroReclamacoes} target="_blank" rel="noopener noreferrer" className={LEGAL}>Livro de Reclamações</a>
          </nav>
        </div>
        <p className="text-[11px] leading-[1.5]">© {new Date().getFullYear()} {COMPANY.tradeName} · {COMPANY.legalName} · NIF {COMPANY.nif} · {COMPANY.postalCity}</p>
      </footer>
    </div>
  )
}
