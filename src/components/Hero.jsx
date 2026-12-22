import MyModal from "./MyModal";
import profile640 from "../assets/jv-profile.webp";
import profile320 from "../assets/jv-profile-320.webp";

/**
 * Hero Component - Terminal-themed intro with profile portrait
 */
const Hero = () => {
  return (
    <section
      className="hero py-16 md:py-24 px-4 md:px-8"
      aria-labelledby="hero-heading"
    >
      <div className="max-w-5xl mx-auto flex flex-col-reverse md:flex-row items-center gap-10 md:gap-14">
        <div className="flex-1 text-center md:text-left space-y-8">
          <h1
            id="hero-heading"
            className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-terminal-text-primary font-sans"
          >
            John P. Vajda
          </h1>

          <p className="text-base md:text-lg text-terminal-green font-mono">
            [ Developer Experience • Product Led Growth • Product Leader ]
          </p>

          <div className="space-y-6 mt-8">
            <p className="text-base md:text-lg text-terminal-text-secondary font-sans leading-relaxed max-w-2xl mx-auto md:mx-0">
              Hey there! 👋  I'm a 0→1 builder with 14 years in Product, Developer Relations, and PLG growth, plus 10 years hands-on as an engineer. I've scaled APIs from hundreds to millions of requests, grown open-source communities from the ground up, and built the product and developer experience early-stage companies need from day one.
            </p>
            <div className="mt-4">
              <MyModal />
            </div>
          </div>
        </div>

        <div className="hero__portrait shrink-0">
          <img
            src={profile640}
            srcSet={`${profile320} 320w, ${profile640} 640w`}
            sizes="(min-width: 1024px) 320px, (min-width: 768px) 260px, 200px"
            width="320"
            height="320"
            alt="Portrait of John P. Vajda"
            fetchPriority="high"
            className="w-[200px] h-[200px] md:w-[260px] md:h-[260px] lg:w-[320px] lg:h-[320px] drop-shadow-[0_0_28px_rgba(127,255,0,0.28)]"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
