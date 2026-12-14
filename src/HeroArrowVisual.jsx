import './HeroArrowVisual.css';

const arrowImage = `${import.meta.env.BASE_URL}images/arrow_teal.png`;

function TwinkleStar({ className }) {
  return (
    <svg className={`hs-arrow-visual__star ${className}`} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0C13.5 7.3 16.7 10.5 24 12c-7.3 1.5-10.5 4.7-12 12C10.5 16.7 7.3 13.5 0 12 7.3 10.5 10.5 7.3 12 0Z" fill="white" />
    </svg>
  );
}

export default function HeroArrowVisual() {
  return (
    <>
      <div className="hs-arrow-visual" aria-hidden="true">
        <div className="hs-arrow-visual__motion">
          <img className="hs-arrow-visual__image" src={arrowImage} alt="" />
        </div>
      </div>
      <div className="hs-arrow-effects" aria-hidden="true">
        <div className="hs-arrow-effects__motion">
          <span className="hs-arrow-visual__glint" />
          <TwinkleStar className="hs-arrow-visual__star--glint" />
          <TwinkleStar className="hs-arrow-visual__star--orb" />
          <TwinkleStar className="hs-arrow-visual__star--tip" />
          <span className="hs-arrow-visual__dot hs-arrow-visual__dot--one" />
          <span className="hs-arrow-visual__dot hs-arrow-visual__dot--two" />
          <span className="hs-arrow-visual__dot hs-arrow-visual__dot--three" />
          <span className="hs-arrow-visual__dot hs-arrow-visual__dot--four" />
        </div>
      </div>
    </>
  );
}
