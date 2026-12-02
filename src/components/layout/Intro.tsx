/**
 * Brief COOLEX logo reveal on the first page of a visit.
 * Pure CSS so it paints before JavaScript loads; the inline script skips it on later pages.
 */
const skipScript = `try{var s=sessionStorage;if(s.getItem('coolex-intro')){document.documentElement.classList.add('intro-seen')}else{s.setItem('coolex-intro','1')}}catch(e){document.documentElement.classList.add('intro-seen')}`;

export function Intro() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: skipScript }} />
      <div className="intro" aria-hidden>
        <div className="intro__inner">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="intro__logo" src="/brand/coolex-logo-white.svg" alt="" width={604} height={140} />
          <span className="intro__bar" />
        </div>
      </div>
    </>
  );
}
