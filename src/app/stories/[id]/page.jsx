import Link from 'next/link';
import React from 'react';

const StoryDetails = async ({params}) => {
    const {id} = await params;
        const devStories =
        [
  {
    "id": 1,
    "name": "Arafat Rahman",
    "designation": "Senior Frontend Engineer",
    "company": "Pathao",
    "experience": "5 years",
    "skills": ["React", "Next.js", "TypeScript", "Tailwind CSS", "Redux"],
    "story": "I started building static HTML pages on a borrowed laptop during university. After failing my first four technical interviews, I rebuilt my portfolio from scratch and focused deeply on JavaScript fundamentals, which eventually landed me my first frontend role.",
    "about": "Frontend specialist passionate about accessible UI, web performance, and mentoring junior developers.",
    "image": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
  },
  {
    "id": 2,
    "name": "Sarah Jenkins",
    "designation": "Full Stack Developer",
    "company": "Stripe",
    "experience": "4 years",
    "skills": ["Node.js", "React", "PostgreSQL", "GraphQL", "Docker"],
    "story": "Transitioning from graphic design to full stack development wasn't easy. I spent six months coding after work every night, breaking down payment APIs and building side projects until I felt confident enough to apply for engineering roles.",
    "about": "Developer who bridges the gap between clean visual design and scalable backend architecture.",
    "image": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop"
  },
  {
    "id": 3,
    "name": "Tanvir Ahmed",
    "designation": "Backend Engineer",
    "company": "bKash",
    "experience": "6 years",
    "skills": ["Go", "Java", "Spring Boot", "Redis", "Kubernetes"],
    "story": "My first production outage taught me more than any textbook ever could. Staying calm, tracing logs systematically, and writing thorough post-mortems shaped how I design resilient distributed systems today.",
    "about": "Backend engineer focused on high-availability fintech systems, microservices, and database optimization.",
    "image": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop"
  },
  {
    "id": 4,
    "name": "Priya Patel",
    "designation": "Mobile App Developer",
    "company": "Shopify",
    "experience": "3 years",
    "skills": ["Flutter", "Dart", "React Native", "Firebase", "REST APIs"],
    "story": "I built a simple local grocery tracker for my parents during a weekend hackathon. Seeing real people use something I wrote sparked my obsession with mobile UX and pushed me to pursue app development full-time.",
    "about": "Cross-platform mobile developer crafting smooth, offline-first experiences for everyday users.",
    "image": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop"
  },
  {
    "id": 5,
    "name": "Daniel Kim",
    "designation": "DevOps Engineer",
    "company": "Atlassian",
    "experience": "7 years",
    "skills": ["AWS", "Terraform", "CI/CD", "Linux", "Prometheus"],
    "story": "I used to dread deployment Fridays. Automating our entire release pipeline with Terraform and GitHub Actions saved the team hours every week and helped me discover my true calling in infrastructure and reliability.",
    "about": "Cloud and automation enthusiast helping engineering teams ship faster and sleep better.",
    "image": "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop"
  },
  {
    "id": 6,
    "name": "Nusrat Jahan",
    "designation": "AI / ML Engineer",
    "company": "Google",
    "experience": "4 years",
    "skills": ["Python", "PyTorch", "TensorFlow", "FastAPI", "SQL"],
    "story": "Linear algebra almost made me quit my computer science degree. Once I stopped memorizing formulas and started applying them to real image classification datasets, everything clicked into place.",
    "about": "Machine learning engineer working on applied NLP, model deployment, and open-source AI tooling.",
    "image": "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop"
  }
]
 const dev=devStories.find((dev)=> dev.id == id)
 if(!dev){
    return <h2>stoey not found</h2>
 }
    return (
<main className="min-h-screen bg-black text-white px-4 py-10 ">
      <div className="max-w-4xl mx-auto">
        {/* Back link */}
        <Link
          href="/stories"
          className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-amber-400 transition-colors mb-8"
        >
          <span>←</span>
          <span>Back to all stories</span>
        </Link>

        {/* Hero / Profile Card */}
        <article className="bg-zinc-900 border border-amber-800 rounded-2xl p-6 sm:p-8 shadow-xl ">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 pb-6 border-b border-zinc-800 ">
            <img
              src={dev.image}
              alt={dev.name}
              className="w-24 h-24 rounded-full object-cover border-2 border-amber-500 shrink-0"
            />

            <div className="space-y-1">
              <h1 className="text-2xl sm:text-3xl font-bold text-white">
                {dev.name}
              </h1>
              <p className="text-amber-400 font-medium">{dev.designation}</p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-zinc-400 pt-1">
                <span>{dev.company}</span>
                <span>•</span>
                <span>{dev.experience}</span>
              </div>
            </div>
          </div>

          {/* About */}
          <section className="py-6 border-b border-zinc-800">
            <h2 className="text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-2">
              About
            </h2>
            <p className="text-zinc-200 italic text-base sm:text-lg">
              &ldquo;{dev.about}&rdquo;
            </p>
          </section>

          {/* Full Story */}
          <section className="py-6 border-b border-zinc-800">
            <h2 className="text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-3">
              Journey &amp; Story
            </h2>
            <p className="text-zinc-300 leading-relaxed text-base whitespace-pre-line">
              {dev.story}
            </p>
          </section>

          {/* Skills */}
          <section className="pt-6">
            <h2 className="text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-3">
              Core Skills
            </h2>
            <div className="flex flex-wrap gap-2">
              {dev.skills.map((skill) => (
                <span
                  key={skill}
                  className="text-xs sm:text-sm bg-zinc-800 text-amber-300 border border-zinc-700 px-3 py-1.5 rounded-full"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>
        </article>

        {/* Previous / Next Navigation */}
        {/* <nav
          aria-label="Story navigation"
          className="flex items-center justify-between gap-4 mt-6"
        >
          {prevDev ? (
            <Link
              href={`/stories/${prevDev.id}`}
              className="bg-zinc-900 border border-zinc-800 hover:border-amber-500/60 rounded-xl px-4 py-3 text-left transition-colors"
            >
              <span className="block text-xs text-zinc-400">← Previous</span>
              <span className="text-sm font-medium text-white">
                {prevDev.name}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {nextDev ? (
            <Link
              href={`/stories/${nextDev.id}`}
              className="bg-zinc-900 border border-zinc-800 hover:border-amber-500/60 rounded-xl px-4 py-3 text-right transition-colors ml-auto"
            >
              <span className="block text-xs text-zinc-400">Next →</span>
              <span className="text-sm font-medium text-white">
                {nextDev.name}
              </span>
            </Link>
          ) : (
            <div />
          )}
        </nav> */}
      </div>
    </main>
    );
};

export default StoryDetails;