import { useEffect, useRef, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Plus, ChartDonut, Wallet, Target } from '@phosphor-icons/react'
import { useAuth } from '../context/AuthContext'
const EASE = [0.22, 1, 0.36, 1]
const ring = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3DD68C]'
const primary = `inline-block rounded-lg bg-[#3DD68C] px-3 py-2 button-md text-black transition-transform duration-300 hover:scale-[1.02] active:scale-[0.98] ${ring}`
const cardCls = 'rounded-2xl border border-[#313131] bg-[#1F1F1F] p-6'
const Reveal = ({ children, className = '' }) => <motion.div className={className} initial={{ opacity:0, y:32 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true, margin:'-80px' }} transition={{ duration:0.7, ease:EASE }}>{children}</motion.div>
const BENEFITS = [
  [Plus, 'Add spending in seconds', 'One button on your home screen opens a short form. Enter the amount, tap a category and save.'],
  [ChartDonut, 'See where it goes', 'A category ring and monthly charts show which habits take the biggest share of your money.'],
  [Wallet, 'Stay inside your budget', 'Set an overall monthly limit and limits per category. The bar warns you as you approach the edge.'],
  [Target, 'Reach your savings goals', 'Create a goal with a target and a date, add to it whenever you can and watch the progress fill up.']]
const STEPS = [['Create your account', 'Register with your email and a password. Your records are tied to your account only.'], ['Add what you spend or earn', 'Use the plus button on the dashboard. Pick a category, enter the amount and save.'], ['Review your month', 'Open the dashboard and analytics to compare income with spending and adjust your budgets.']]
const FAQ = [
  ['Is my financial data private?', 'Yes. Each record is stored against your account, and the database rules only allow you to read and change your own entries.'],
  ['Does it work on my phone?', 'Yes. DailySpend runs in any modern phone browser, with a layout built for small screens.'],
  ['Which currency does it use?', 'Indian rupees by default. You can switch to another currency in Settings.'],
  ['Does it connect to my bank?', 'No. You add each expense and income entry yourself, so nothing is shared with a bank.'],
  ['Can I set budgets by category?', 'Yes. Set one overall monthly budget and separate budgets for categories such as Food or Rent. Each month keeps its own record.'],
  ['Can I export my entries?', 'Yes. Export any filtered list of transactions as a CSV file from the dashboard, the transactions page or analytics.']]
const SEGS = [[60.4, 10, '#FFAC7A'], [50.4, 90.4, '#8FA8F2'], [15.2, 160.8, '#E6E68A'], [10.2, 196, '#E879A8'], [15.2, 226.2, '#8A8A8A']]
const TAGLINE = 'Small purchases add up quietly. DailySpend keeps them in view, so every month ends the way you planned.'
function Tagline() {
  const words = TAGLINE.split(' '), refs = useRef([]), [on, setOn] = useState(new Set())
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setOn(new Set(words.map((_, i) => i))); return }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setOn(p => new Set(p).add(Number(e.target.dataset.i))) }), { rootMargin:'0px 0px -35% 0px' })
    refs.current.forEach(r => r && io.observe(r)); return () => io.disconnect()
  }, [])
  return <p className="heading-3 max-w-[680px]">{words.map((w, i) => <span key={i} data-i={i} ref={el => (refs.current[i] = el)} className={`transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${on.has(i) ? 'text-white' : 'text-white/30'}`}>{w} </span>)}</p>
}
export default function Landing() {
  const { user, loading } = useAuth()
  if (loading) return <div className="min-h-screen bg-[#181818]" />
  if (user) return <Navigate to="/dashboard" replace />
  return <div className="min-h-screen bg-[#181818] text-white">
    <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-3 focus:py-2 focus:text-black">Skip to content</a>
    <nav aria-label="Main" className="fixed inset-x-0 top-4 z-40 mx-auto flex w-[calc(100%-32px)] max-w-2xl items-center justify-between rounded-2xl border border-[#313131] bg-[#181818]/80 p-2 backdrop-blur-md">
      <Link to="/" className={`flex items-center gap-2 rounded-lg ${ring}`}><span className="grid h-8 w-8 place-items-center rounded-lg bg-[#3DD68C] button-sm text-black">D</span><span className="title-3">DailySpend</span></Link>
      <div className="flex items-center gap-4"><a href="#how" className={`hidden rounded-lg body-6 text-[#9B9B9B] transition-colors duration-300 hover:text-white sm:inline ${ring}`}>How it works</a><a href="#faq" className={`hidden rounded-lg body-6 text-[#9B9B9B] transition-colors duration-300 hover:text-white sm:inline ${ring}`}>FAQ</a>
        <Link to="/login" className={`rounded-lg border border-[#313131] bg-[#272727] px-3 py-2 button-sm transition-transform duration-300 hover:scale-[1.02] active:scale-[0.98] ${ring}`}>Login</Link></div></nav>
    <main id="main">
      <section className="mx-auto max-w-5xl px-4 pb-24 pt-40">
        <motion.div initial={{ opacity:0, y:32 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.7, ease:EASE }} className="mx-auto flex flex-col items-center text-center">
          <h1 className="heading-1 max-w-[680px] bg-gradient-to-r from-white to-[#9B9B9B] bg-clip-text text-transparent">Know where every rupee goes<br className="hidden sm:block" /> without the spreadsheet</h1>
          <p className="body-3 mt-6 max-w-[680px] text-[#9B9B9B]">DailySpend is a personal expense tracker for everyday budgets. Add a spending entry in a few taps, set monthly limits and see your categories at a glance.</p>
          <div className="mt-8"><Link to="/register" className={primary}>Create your account</Link></div>
          <p className="caption-4 mt-4 text-[#9B9B9B]">Your entries stay private to your account.</p></motion.div>
        <Reveal className={cardCls + ' mx-auto mt-16 max-w-3xl'}>
          <div className="grid items-center gap-6 sm:grid-cols-2"><div><p className="body-6 text-[#9B9B9B]">Total balance</p><p className="text-4xl font-semibold">₹1,84,326</p>
            <div className="mt-6 grid grid-cols-2 gap-3"><div className="rounded-xl bg-[#272727] p-3"><p className="caption-4 text-[#9B9B9B]">Income</p><p className="title-3 text-[#3DD68C]">₹61,320</p></div><div className="rounded-xl bg-[#272727] p-3"><p className="caption-4 text-[#9B9B9B]">Expenses</p><p className="title-3 text-[#FF8A7A]">₹42,180</p></div></div></div>
            <svg viewBox="0 0 100 100" className="mx-auto h-48 w-48" role="img" aria-label="Spending by category, sample data"><g fill="none" strokeWidth="14" strokeLinecap="round" transform="rotate(-90 50 50)">{SEGS.map(([l, o, c]) => <circle key={c} cx="50" cy="50" r="40" stroke={c} strokeDasharray={`${l} 251.3`} strokeDashoffset={-o} />)}</g></svg></div>
          <p className="caption-4 mt-4 text-[#9B9B9B]">Sample data shown for illustration.</p></Reveal></section>
      <section className="mx-auto max-w-5xl px-4 py-24"><Reveal><h2 className="heading-2 max-w-[680px]">Everything you need to run your month</h2></Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2">{BENEFITS.map(([Icon, t, d]) => <Reveal key={t} className={cardCls}><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#272727]"><Icon size={20} color="#3DD68C" weight="bold" /></span><h3 className="heading-6 mt-4">{t}</h3><p className="body-6 mt-2 text-[#9B9B9B]">{d}</p></Reveal>)}</div></section>
      <section className="mx-auto max-w-5xl px-4 py-24"><Tagline /></section>
      <section id="how" className="mx-auto max-w-5xl px-4 py-24"><Reveal><h2 className="heading-2 max-w-[680px]">Up and running in three steps</h2></Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-3">{STEPS.map(([t, d], i) => <Reveal key={t} className={cardCls}><span className="button-sm text-[#3DD68C]">Step {i + 1}</span><h3 className="heading-6 mt-2">{t}</h3><p className="body-6 mt-2 text-[#9B9B9B]">{d}</p></Reveal>)}</div></section>
      <section id="faq" className="mx-auto max-w-3xl px-4 py-24"><Reveal><h2 className="heading-2">Questions, answered</h2></Reveal>
        <div className="mt-12 space-y-3">{FAQ.map(([q, a]) => <details key={q} className="group rounded-2xl border border-[#313131] bg-[#1F1F1F] p-4"><summary className={`flex cursor-pointer list-none items-center justify-between gap-4 rounded-lg title-3 ${ring}`}>{q}<Plus size={16} className="shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-open:rotate-45" /></summary><p className="body-6 mt-3 text-[#9B9B9B]">{a}</p></details>)}</div></section>
      <section className="mx-auto max-w-5xl px-4 pb-24 pt-12"><Reveal className={cardCls + ' flex flex-col items-center p-8 text-center sm:p-12'}>
        <h2 className="heading-2 max-w-[680px]">Start tracking your spending today</h2><p className="body-3 mt-4 max-w-[680px] text-[#9B9B9B]">Your entries are yours. Edit or delete any of them whenever you like.</p>
        <div className="mt-8"><Link to="/register" className={primary}>Create your account</Link></div></Reveal></section></main>
    <footer className="border-t border-[#313131] px-4 py-8 text-center caption-4 text-[#9B9B9B]">DailySpend, built with React and Firebase.</footer></div>
}
