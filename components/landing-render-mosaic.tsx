import Image from "next/image";
import { landingRenders } from "@/lib/content";

export default function LandingRenderMosaic() {
  return (
    <div className="landing-mosaic">
      {landingRenders.map((render) => (
        <div
          key={render.id}
          className={`landing-render landing-render--${render.tone}`}
        >
          {render.src ? (
            <Image
              src={render.src}
              alt={render.alt}
              fill
              priority
              sizes="(max-width: 1023px) 34vw, 33vw"
              className="object-cover"
              style={render.focus ? { objectPosition: render.focus } : undefined}
            />
          ) : (
            <>
              <div className="landing-render-lines" aria-hidden="true" />
              <span className="landing-render-index">
                RENDER {render.id}
              </span>
              <span className="landing-render-note">
                TO BE PROVIDED
              </span>
            </>
          )}
        </div>
      ))}
    </div>
  );
}
