import { useState } from 'react';
import { Link } from 'react-router-dom';
import { getScentById } from '../data/scents';

interface QuizOption  { label: string; emoji: string; value: string; }
interface QuizQuestion { question: string; options: QuizOption[]; }

const questions: QuizQuestion[] = [
  {
    question: 'Welke sfeer spreekt je het meest aan?',
    options: [
      { label: 'Avontuurlijk & krachtig', emoji: '🌲', value: 'wild' },
      { label: 'Romantisch & zacht',      emoji: '🌸', value: 'romantic' },
      { label: 'Mysterieus & exotisch',   emoji: '🏺', value: 'exotic' },
      { label: 'Warm & gezellig',         emoji: '🕯️', value: 'warm' },
    ],
  },
  {
    question: 'Op welk moment rij je het liefst?',
    options: [
      { label: 'Vroege ochtend',  emoji: '🌅', value: 'morning' },
      { label: 'Zonnig overdag', emoji: '☀️', value: 'day' },
      { label: 'Zonsondergang',  emoji: '🌇', value: 'evening' },
      { label: 'Nacht',          emoji: '🌙', value: 'night' },
    ],
  },
  {
    question: 'Welke geurstijl spreekt je aan?',
    options: [
      { label: 'Houtachtig & kruidig', emoji: '🌿', value: 'woody' },
      { label: 'Bloemig & fris',       emoji: '🌺', value: 'floral' },
      { label: 'Zoet & warm',          emoji: '✨', value: 'sweet' },
      { label: 'Pittig & intens',      emoji: '🌶', value: 'spicy' },
    ],
  },
  {
    question: 'Wat past bij jouw rijstijl?',
    options: [
      { label: 'Sportief & snel',       emoji: '🏎️', value: 'sport' },
      { label: 'Comfortabel & rustig',  emoji: '🛋️', value: 'comfort' },
      { label: 'Stoer & avontuurlijk',  emoji: '🚙', value: 'adventure' },
      { label: 'Elegant & luxe',        emoji: '💎', value: 'luxury' },
    ],
  },
];

function recommendScent(answers: string[]): string {
  const combined = answers.join(' ');
  if (combined.includes('wild')    || combined.includes('woody')  || combined.includes('sport'))    return 'savage';
  if (combined.includes('romantic')|| combined.includes('floral') || combined.includes('morning'))  return 'la-vie-est-belle';
  if (combined.includes('exotic')  || combined.includes('night')  || combined.includes('adventure'))return 'arabian-tonka';
  if (combined.includes('warm')    || combined.includes('sweet')  || combined.includes('luxury'))   return 'amber';
  if (combined.includes('spicy')   || combined.includes('evening'))                                 return 'infrared-spice';
  return 'flora';
}

export default function GeurQuiz() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers]         = useState<string[]>([]);
  const [result, setResult]           = useState<string | null>(null);

  const totalSteps = questions.length;
  const question   = questions[currentStep];
  const progress   = (currentStep / totalSteps) * 100;

  const handleOption = (value: string) => {
    const newAnswers = [...answers, value];
    setAnswers(newAnswers);
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setResult(recommendScent(newAnswers));
    }
  };

  const handleRestart = () => { setCurrentStep(0); setAnswers([]); setResult(null); };

  /* ── Result screen ── */
  if (result) {
    const scent = getScentById(result);
    const productSlug =
      result === 'flora' || result === 'amber' || result === 'infrared-spice'
        ? 'starter-kit-amber'
        : `starter-kit-${result}`;

    return (
      <main style={{ minHeight: '80vh', background: 'var(--off-white)' }}>
        <div className="container" style={{ padding: '5rem 0', maxWidth: '580px' }}>
          <div className="text-center mb-4">
            <span className="section-label">Jouw resultaat</span>
            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontSize: 'clamp(1.8rem, 4vw, 2.6rem)',
                letterSpacing: '-0.02em',
                marginBottom: '0.5rem',
              }}
            >
              Jouw perfecte geur
            </h1>
            <p style={{ color: 'var(--gray-500)', fontSize: '0.9rem' }}>
              Op basis van jouw antwoorden raden wij aan:
            </p>
          </div>

          {scent && (
            <div
              style={{
                background: 'var(--white)',
                border: '1px solid var(--gray-100)',
                borderRadius: '3px',
                overflow: 'hidden',
                marginBottom: '1.5rem',
              }}
            >
              <div style={{ height: '4px', background: scent.color }} />
              <div style={{ padding: '2.5rem', textAlign: 'center' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{scent.emoji}</div>
                <h2
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: '1.8rem',
                    letterSpacing: '-0.02em',
                    marginBottom: '0.5rem',
                  }}
                >
                  {scent.name}
                </h2>
                <p style={{ color: 'var(--gray-500)', marginBottom: '1.25rem', lineHeight: 1.7, fontSize: '0.9rem' }}>
                  {scent.description}
                </p>
                <div className="d-flex justify-content-center gap-2 flex-wrap mb-4">
                  {scent.notes.map((note) => (
                    <span
                      key={note}
                      style={{
                        background: 'var(--gray-50)',
                        borderRadius: '2px',
                        padding: '4px 12px',
                        fontSize: '0.78rem',
                        color: 'var(--gray-700)',
                        fontWeight: 500,
                        letterSpacing: '0.04em',
                      }}
                    >
                      {note}
                    </span>
                  ))}
                </div>
                <div className="d-flex flex-column gap-2 align-items-center">
                  <Link to={`/product/${productSlug}`} className="btn-primary" style={{ minWidth: '220px' }}>
                    Bekijk product
                  </Link>
                  <button className="btn-secondary" style={{ minWidth: '220px' }} onClick={handleRestart}>
                    Opnieuw doen
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="text-center">
            <p style={{ color: 'var(--gray-500)', fontSize: '0.85rem' }}>
              Wil je alle geuren vergelijken?{' '}
              <Link to="/shop" style={{ color: 'var(--black)', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: '3px' }}>
                Bekijk de collectie
              </Link>
            </p>
          </div>
        </div>
      </main>
    );
  }

  /* ── Quiz screen ── */
  return (
    <main style={{ minHeight: '80vh', background: 'var(--off-white)' }}>
      <div className="container" style={{ padding: '5rem 0', maxWidth: '640px' }}>
        {/* Header */}
        <div className="text-center mb-4">
          <span className="section-label">Persoonlijk advies</span>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 'clamp(1.8rem, 3.5vw, 2.4rem)',
              letterSpacing: '-0.02em',
              marginBottom: '0.5rem',
            }}
          >
            Vind jouw perfecte geur
          </h1>
          <p style={{ color: 'var(--gray-500)', fontSize: '0.9rem' }}>
            {totalSteps} korte vragen. Persoonlijk advies.
          </p>
        </div>

        {/* Progress */}
        <div className="quiz-progress" style={{ marginBottom: '0.75rem' }}>
          <div className="quiz-progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <p style={{ fontSize: '0.75rem', color: 'var(--gray-500)', textAlign: 'right', marginBottom: '2.5rem', letterSpacing: '0.04em' }}>
          {currentStep + 1} / {totalSteps}
        </p>

        {/* Question */}
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: 'clamp(1.3rem, 2.5vw, 1.7rem)',
            textAlign: 'center',
            marginBottom: '2rem',
            letterSpacing: '-0.01em',
          }}
        >
          {question.question}
        </h2>

        {/* Options */}
        <div className="row g-3">
          {question.options.map((option) => (
            <div key={option.value} className="col-6">
              <button className="quiz-option w-100" onClick={() => handleOption(option.value)}>
                <span className="option-emoji">{option.emoji}</span>
                <span style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--black)' }}>
                  {option.label}
                </span>
              </button>
            </div>
          ))}
        </div>

        {currentStep > 0 && (
          <div className="text-center mt-4">
            <button
              onClick={() => { setCurrentStep(currentStep - 1); setAnswers(answers.slice(0, -1)); }}
              style={{ background: 'none', border: 'none', color: 'var(--gray-500)', fontSize: '0.82rem', cursor: 'pointer', letterSpacing: '0.02em' }}
            >
              ← Vorige vraag
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
