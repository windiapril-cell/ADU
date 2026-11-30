import logoUnuha from '../assets/logo-unuha.jpg'
import { IconStar } from './Icons'

interface Props {
  onStart: () => void
}

export default function Splash({ onStart }: Props) {
  return (
    <section className="screen splash">
      <span className="sq" style={{ width: 60, height: 60, top: -8, right: 60 }} />
      <span className="sq" style={{ width: 46, height: 46, top: 16, right: -10 }} />
      <span className="sq" style={{ width: 64, height: 64, bottom: 150, left: 24 }} />
      <span className="sq" style={{ width: 48, height: 48, bottom: 130, left: 70 }} />

      <div className="mid">
        <div className="logo" aria-hidden="true">
          <i className="a" />
          <i className="b">
            <IconStar />
          </i>
          <i className="c" />
          <i className="d" />
        </div>
        <h1 className="brand">DOLAN</h1>
        <p className="tag">
          Digital Olah Logika
          <br />
          Ajar Nusantara
        </p>
        <button className="cta-pill" onClick={onStart}>
          Main sambil mikir
        </button>
      </div>

      <div className="bot">
        <div className="bar" role="progressbar" aria-label="Memuat">
          <b />
        </div>
        <div className="dev">
          <img className="unuha" src={logoUnuha} alt="Logo Universitas Nurul Huda" width={56} height={56} />
          Dikembangkan oleh
          <strong>Pendidikan Teknologi Informasi</strong>
          <strong>Universitas Nurul Huda</strong>
        </div>
      </div>
    </section>
  )
}
