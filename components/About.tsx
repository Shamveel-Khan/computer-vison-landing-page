import { GlowingEffect } from "@/components/ui/glowing-effect"

interface AboutProps {
  heading: string;
  subheading: string;
  description: string;
  imageSrc: string;
  imageAlt?: string;
}

export default function About({ heading, subheading, description, imageSrc, imageAlt = "About" }: AboutProps) {
  return (
    <section id="about" className="relative z-20 py-24">
      <div className="container p-12 rounded-2xl z-50 bg-(#09090b) border border-zinc-800 mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left side - Text Content */}
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light mb-6 text-balance">{heading}</h2>
            <p className="text-lg md:text-xl text-zinc-400">{subheading}</p>
            <p className="text-base md:text-lg text-zinc-400 leading-relaxed">{description}</p>
          </div>

          {/* Right side - Image with Glowing Effect */}
          <div className="relative rounded-2xl border border-zinc-800 p-3">
            <GlowingEffect
              blur={0}
              borderWidth={2}
              spread={80}
              glow={true}
              disabled={false}
              proximity={64}
              inactiveZone={0.01}
            />
            <div className="relative bg-(#0a0a0a) rounded-xl overflow-hidden">
              <img 
                src={imageSrc} 
                alt={imageAlt}
                className="w-full h-auto max-h-96 object-cover rounded-xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}