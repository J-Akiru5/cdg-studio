import Image from "next/image";
import { landingRenders } from "@/lib/content";

const AREAS: Record<string, "top1" | "top2" | "side"> = {
  "01": "top1",
  "02": "side",
  "03": "top2",
};

export default function LandingRenderMosaic() {
  return (
    <>
      {landingRenders.map((render) => (
        <div
          key={render.id}
          className={`landing-media landing-media--${AREAS[render.id] ?? "top1"}`}
        >
          {render.src ? (
            <Image
              src={render.src}
              alt={render.alt}
              fill
              preload={render.id === "01"}
              loading={render.id === "01" ? undefined : "eager"}
              fetchPriority={render.id === "01" ? undefined : "low"}
              sizes={
                render.id === "02"
                  ? "(max-width: 1023px) 33vw, 26vw"
                  : "(max-width: 1023px) 33vw, 37vw"
              }
              className="object-cover"
              style={render.focus ? { objectPosition: render.focus } : undefined}
            />
          ) : null}
        </div>
      ))}
    </>
  );
}
