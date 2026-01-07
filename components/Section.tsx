import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { GlowingEffect } from "@/components/ui/glowing-effect"

interface SectionProps {
  heading: string;
  subheading: string;
}

export default function Section({ heading, subheading }: SectionProps) {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/projects.json')
      .then(response => response.json())
      .then(data => {
        setProjects(data.projects);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error loading projects:', error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <section id="capabilities" className="relative z-20 py-24">
        <div className="container p-12 rounded-2xl z-50 bg-(#09090b) border border-zinc-800 mx-auto px-6 lg:px-12">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light mb-6 text-balance">{heading}</h2>
          <p className="text-lg md:text-xl text-zinc-400">Loading projects...</p>
        </div>
      </section>
    );
  }

  return (
    <section id="capabilities" className="relative z-20 py-24">
      <div className="container p-12 rounded-2xl z-50 bg-(#09090b) border border-zinc-800 mx-auto px-6 lg:px-12">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-light mb-6 text-balance">{heading}</h2>
        
        <p className="text-lg md:text-xl text-zinc-400 mb-10">
          {subheading}
        </p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {projects.map((project) => (
            <div key={project.id} className="relative rounded-2xl border border-zinc-800 p-3">
              <GlowingEffect
                blur={0}
                borderWidth={2}
                spread={80}
                glow={true}
                disabled={false}
                proximity={64}
                inactiveZone={0.01}
              />
              <div className="relative bg-(#0a0a0a) rounded-xl p-6">
                <h3 className="text-2xl font-light mb-4">{project.title}</h3>
                <p className="text-zinc-400 leading-relaxed mb-6">
                  {project.description}
                </p>
                <a
                  href={project.link}
                  className="inline-flex items-center text-white hover:text-zinc-300 transition-colors duration-300 group"
                >
                  <span className="underline">Learn More</span>
                  <ArrowRight className="ml-1 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}