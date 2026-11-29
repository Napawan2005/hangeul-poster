import { useState } from 'react'

const INITIALS = [...'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ']
const VOWELS = [...'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ']
const FINALS = ['–', ...'ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ']

// Unicode Hangul syllable formula
const syllable = (l, v, t) => 0xac00 + (l * 21 + v) * 28 + t

const TRIO = [
  { ch: '·', color: 'var(--red)', name: '천 ฟ้า', note: 'จุดกลม แทนดวงอาทิตย์' },
  { ch: 'ㅡ', color: 'var(--yellow)', name: '지 ดิน', note: 'เส้นนอน แทนพื้นโลกที่ราบเรียบ' },
  { ch: 'ㅣ', color: 'var(--blue)', name: '인 คน', note: 'เส้นตั้ง แทนคนยืนตรง' },
]

const JAMO = [
  { ch: 'ㄱ', name: '아음 เสียงเพดานอ่อน', note: 'โคนลิ้นยกขึ้นปิดลำคอ' },
  { ch: 'ㄴ', name: '설음 เสียงปุ่มเหงือก', note: 'ปลายลิ้นแตะหลังฟันบน' },
  { ch: 'ㅁ', name: '순음 เสียงริมฝีปาก', note: 'รูปปากที่ปิดสนิท' },
  { ch: 'ㅅ', name: '치음 เสียงฟัน', note: 'รูปซี่ฟัน' },
  { ch: 'ㅇ', name: '후음 เสียงคอ', note: 'รูปลำคอที่เปิดกลม' },
]

function Chips({ id, items, value, onChange }) {
  return (
    <div className="chips" id={id}>
      {items.map((ch, i) => (
        <button key={ch + i} type="button" aria-pressed={i === value} onClick={() => onChange(i)}>
          {ch}
        </button>
      ))}
    </div>
  )
}

function Composer() {
  const [l, setL] = useState(18) // ㅎ
  const [v, setV] = useState(0)  // ㅏ
  const [t, setT] = useState(4)  // ㄴ → 한
  const code = syllable(l, v, t)
  return (
    <div className="composer">
      <div className="block">
        <output aria-live="polite">{String.fromCharCode(code)}</output>
        <code>U+{code.toString(16).toUpperCase()}</code>
      </div>
      <div className="pick">
        <div className="row"><label>초성 พยัญชนะต้น</label><Chips id="r1" items={INITIALS} value={l} onChange={setL} /></div>
        <div className="row"><label>중성 สระ</label><Chips id="r2" items={VOWELS} value={v} onChange={setV} /></div>
        <div className="row"><label>종성 ตัวสะกด</label><Chips id="r3" items={FINALS} value={t} onChange={setT} /></div>
      </div>
    </div>
  )
}

function Waves() {
  return (
    <div className="waves" aria-hidden="true">
      <svg viewBox="0 0 2880 120" preserveAspectRatio="none">
        <path d="M0 40 C360 0 360 80 720 40 S1080 0 1440 40 S1800 80 2160 40 S2520 0 2880 40 V120 H0Z" fill="#6a3fb0" />
      </svg>
      <svg viewBox="0 0 2880 120" preserveAspectRatio="none">
        <path d="M0 80 C360 50 360 110 720 80 S1080 50 1440 80 S1800 110 2160 80 S2520 50 2880 80 V120 H0Z" fill="#2a1650" />
      </svg>
    </div>
  )
}

export default function App() {
  return (
    <>
      <div className="wrap">
        <div className="bands" aria-hidden="true">
          {['var(--blue)', 'var(--red)', 'var(--yellow)', '#2a0f47', '#e9dcf7'].map((c) => <i key={c} style={{ background: c }} />)}
        </div>

        <header className="hero">
          <h1><span>한</span><span>글</span></h1>
          <div className="meta">
            <div className="eyebrow">훈민정음 · สร้าง 1443 / ประกาศใช้ 1446</div>
            <p>อักษรเกาหลีที่ถูกออกแบบขึ้นโดยพระเจ้าเซจงมหาราช ไม่ได้วิวัฒนาการมาเอง พยัญชนะเลียนรูปปากและลิ้นขณะออกเสียง สระสร้างจากฟ้า ดิน และคน</p>
            <p className="quote">나랏말ᄊᆞ미 듕귁에 달아<br /><small>"ภาษาของประเทศเราต่างจากจีน…" คำนำของหุนมินจองอึม</small></p>
          </div>
        </header>

        <section>
          <h2>สระ: ฟ้า · ดิน · คน (천지인)</h2>
          <p className="sub">สระทั้งหมดประกอบจากเส้นพื้นฐานสามแบบนี้ เช่น ㅣ+· = ㅏ และ ·+ㅡ = ㅗ</p>
          <div className="trio">
            {TRIO.map((x) => (
              <div key={x.ch}><b style={{ color: x.color }}>{x.ch}</b><strong>{x.name}</strong><small>{x.note}</small></div>
            ))}
          </div>
        </section>

        <section>
          <h2>พยัญชนะแม่ห้าตัว เลียนรูปอวัยวะออกเสียง</h2>
          <p className="sub">พยัญชนะที่เหลือได้จากการเติมขีดให้ห้าตัวนี้ เช่น ㄱ→ㅋ, ㄴ→ㄷ→ㅌ, ㅅ→ㅈ→ㅊ</p>
          <div className="jamo">
            {JAMO.map((x) => (
              <div key={x.ch}><b>{x.ch}</b><strong>{x.name}</strong><small>{x.note}</small></div>
            ))}
          </div>
        </section>

        <section>
          <h2>ลองประกอบพยางค์</h2>
          <p className="sub">ฮันกึลเขียนเป็นบล็อกพยางค์: ต้น + สระ + (ตัวสะกด) ทุกบล็อกมีตำแหน่งใน Unicode ตามสูตร U+AC00 + (ต้น×21 + สระ)×28 + สะกด รวมได้ 11,172 พยางค์</p>
          <Composer />
        </section>

        <footer><span>10월 9일 한글날 · 9 ตุลาคม วันฮันกึล</span><span>보라 · ธีมคลื่นม่วง</span></footer>
      </div>
      <Waves />
    </>
  )
}
