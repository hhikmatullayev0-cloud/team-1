import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Sparkles, X, Send, Bot, User } from 'lucide-react'
import useStore from '../store/useStore'

const rules = [
  {
    answer: 'appointment',
    words: ['qabul', 'yozilish', 'bron', 'запис', 'приём', 'прием', 'appointment', 'book'],
  },
  {
    answer: 'doctor',
    words: ['shifokor', 'vrach', 'врач', 'доктор', 'doctor', 'mutaxassis', 'специалист', 'specialist'],
  },
  {
    answer: 'hours',
    words: ['vaqt', 'soat', 'время', 'часы', 'часов', 'hours', 'open', 'time', 'ish'],
  },
  {
    answer: 'location',
    words: ['manzil', 'qayerda', 'qaerda', 'адрес', 'где', 'address', 'location', 'where', 'topish'],
  },
  {
    answer: 'price',
    words: ['narx', 'qancha', 'pul', 'цена', 'стоимость', 'сколько', 'price', 'cost', 'pay'],
  },
  {
    answer: 'emergency',
    words: ['shoshil', 'tez yordam', 'скор', 'сроч', 'emergency', 'urgent', 'ambulance'],
  },
  {
    answer: 'thanks',
    words: ['rahmat', 'tashakkur', 'спасибо', 'благодар', 'thank', 'thanks', 'thx'],
  },
]

const matchAnswer = (input) => {
  const text = input.toLowerCase()
  for (const rule of rules) {
    if (rule.words.some((w) => text.includes(w))) return rule.answer
  }
  return 'fallback'
}

const AiAssistant = () => {
  const { t } = useTranslation()
  const open = useStore((s) => s.assistantOpen)
  const openAssistant = useStore((s) => s.openAssistant)
  const closeAssistant = useStore((s) => s.closeAssistant)

  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const scrollRef = useRef(null)

  const send = (raw) => {
    const text = (raw ?? input).trim()
    if (!text || typing) return
    setMessages((m) => [...m, { role: 'user', text }])
    setInput('')
    setTyping(true)
    setTimeout(() => {
      setMessages((m) => [
        ...m,
        { role: 'bot', text: t(`assistant.answers.${matchAnswer(text)}`) },
      ])
      setTyping(false)
    }, 800)
  }

  useEffect(() => {
    if (open && messages.length === 0) {
      setMessages([{ role: 'bot', text: t('assistant.greeting') }])
    }
  }, [open, messages.length, t])

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: 'smooth',
    })
  }, [messages, typing])

  const chips = t('assistant.chips', { returnObjects: true })

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => (open ? closeAssistant() : openAssistant())}
        className="animate-float-glow fixed bottom-6 right-6 z-[90] flex size-14 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white transition-transform hover:scale-110"
        aria-label={t('assistant.open')}
      >
        {open ? <X className="size-6" /> : <Sparkles className="size-6" />}
      </button>

      {/* Chat panel */}
      {open && (
        <div className="fixed bottom-24 right-4 z-[90] flex h-[30rem] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#10152b] text-white shadow-[0_0_60px_rgba(0,0,0,0.6)]">
          {/* Header */}
          <div className="flex items-center gap-3 bg-gradient-to-r from-violet-700 to-fuchsia-700 px-5 py-4">
            <div className="relative flex size-10 items-center justify-center rounded-2xl bg-white/15">
              <Bot className="size-5" />
              <span className="absolute -right-0.5 -top-0.5 size-2.5 rounded-full bg-emerald-400" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-display font-bold">{t('assistant.title')}</p>
              <p className="truncate text-xs text-white/70">
                {t('assistant.subtitle')}
              </p>
            </div>
            <button
              onClick={closeAssistant}
              className="rounded-full p-1.5 transition-colors hover:bg-white/15"
              aria-label={t('assistant.close')}
            >
              <X className="size-4" />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex items-end gap-2 ${m.role === 'user' ? 'justify-end' : ''}`}
              >
                {m.role === 'bot' && (
                  <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-violet-600/40">
                    <Bot className="size-4" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    m.role === 'user'
                      ? 'rounded-br-sm bg-gradient-to-r from-violet-600 to-fuchsia-600'
                      : 'rounded-bl-sm bg-white/10'
                  }`}
                >
                  {m.text}
                </div>
                {m.role === 'user' && (
                  <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-fuchsia-600/40">
                    <User className="size-4" />
                  </div>
                )}
              </div>
            ))}
            {typing && (
              <div className="flex items-end gap-2">
                <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-violet-600/40">
                  <Bot className="size-4" />
                </div>
                <div className="flex gap-1 rounded-2xl rounded-bl-sm bg-white/10 px-4 py-3">
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className="size-1.5 animate-bounce rounded-full bg-white/60"
                      style={{ animationDelay: `${i * 0.15}s` }}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Chips */}
          <div className="flex gap-2 overflow-x-auto px-4 pb-2">
            {chips.map((c) => (
              <button
                key={c}
                onClick={() => send(c)}
                className="shrink-0 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs text-white/80 transition-colors hover:border-violet-400 hover:text-white"
              >
                {c}
              </button>
            ))}
          </div>

          {/* Input */}
          <div className="border-t border-white/10 p-3">
            <form
              className="flex items-center gap-2"
              onSubmit={(e) => {
                e.preventDefault()
                send()
              }}
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t('assistant.placeholder')}
                className="min-w-0 flex-1 rounded-full border border-white/15 bg-white/10 px-4 py-2.5 text-sm outline-none transition-colors placeholder:text-white/40 focus:border-violet-400"
              />
              <button
                type="submit"
                className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 transition-transform hover:scale-105"
                aria-label={t('assistant.send')}
              >
                <Send className="size-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  )
}

export default AiAssistant
