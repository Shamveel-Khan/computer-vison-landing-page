import { GlowingEffect } from "@/components/ui/glowing-effect"
import { Mail, Instagram, Linkedin, Github } from "lucide-react"

interface ContactProps {
  heading: string;
  subheading: string;
  email: string;
  instagram: string;
  linkedin: string;
  github: string;
}

export default function Contact({ heading, subheading, email, instagram, linkedin, github }: ContactProps) {
  return (
    <section id="contact" className="relative z-20 py-24">
      <div className="container p-12 rounded-2xl z-50 bg-(#09090b) border border-zinc-800 mx-auto px-6 lg:px-12">
        <div className="space-y-8">
          {/* Heading and subheading */}
          <div className="space-y-6 text-center">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-balance">{heading}</h2>
            <p className="text-lg md:text-xl text-zinc-400">{subheading}</p>
          </div>

          {/* Social Icons with glowing effect */}
          <div className="flex justify-center gap-8 pt-4">
            {/* Instagram Icon */}
            <div className="relative rounded-full p-1">
              <GlowingEffect
                blur={0}
                borderWidth={2}
                spread={80}
                glow={true}
                disabled={false}
                proximity={64}
                inactiveZone={0.01}
              />
              <a
                href={instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="relative bg-(#0a0a0a) rounded-full w-20 h-20 flex items-center justify-center border border-zinc-800 transition-colors duration-300 hover:border-zinc-600"
              >
                <Instagram className="w-8 h-8 text-white" />
              </a>
            </div>

            {/* LinkedIn Icon */}
            <div className="relative rounded-full p-1">
              <GlowingEffect
                blur={0}
                borderWidth={2}
                spread={80}
                glow={true}
                disabled={false}
                proximity={64}
                inactiveZone={0.01}
              />
              <a
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="relative bg-(#0a0a0a) rounded-full w-20 h-20 flex items-center justify-center border border-zinc-800 transition-colors duration-300 hover:border-zinc-600"
              >
                <Linkedin className="w-8 h-8 text-white" />
              </a>
            </div>

            {/* GitHub Icon */}
            <div className="relative rounded-full p-1">
              <GlowingEffect
                blur={0}
                borderWidth={2}
                spread={80}
                glow={true}
                disabled={false}
                proximity={64}
                inactiveZone={0.01}
              />
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="relative bg-(#0a0a0a) rounded-full w-20 h-20 flex items-center justify-center border border-zinc-800 transition-colors duration-300 hover:border-zinc-600"
              >
                <Github className="w-8 h-8 text-white" />
              </a>
            </div>
          </div>

          {/* Prefer email text */}
          <div className="flex justify-center pt-2">
            <p className="text-base md:text-lg text-zinc-400 leading-relaxed">
              Prefer email?
            </p>
          </div>

          {/* Smaller email box with glowing effect */}
          <div className="flex justify-center">
            <div className="relative rounded-2xl border border-zinc-800 p-3 max-w-md w-full">
              <GlowingEffect
                blur={0}
                borderWidth={2}
                spread={80}
                glow={true}
                disabled={false}
                proximity={64}
                inactiveZone={0.01}
              />
              <div className="relative bg-(#0a0a0a) rounded-xl p-4 flex items-center gap-3">
                <Mail className="w-5 h-5 text-zinc-400 flex-shrink-0" />
                <a
                  href={`mailto:${email}`}
                  className="text-base text-zinc-300 hover:text-white transition-colors duration-300 underline"
                >
                  {email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}