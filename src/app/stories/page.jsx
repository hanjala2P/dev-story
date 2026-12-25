import StoryCard from '@/Components/StoryCard';
import Title from '@/Components/Title';
import React from 'react';

const Stories = () => {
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


    return (
        <div>
            <Title><h2 className='text-4xl font-bold'> Explore Dev Stories</h2></Title>
            <div className='p-4 grid grid-cols-3 gap-12 mt-12'>
                {
                    devStories.map((dev )=> (
                        // <li className='list-decimal' key={dev.id}>{dev.name}</li>
                        <StoryCard key={dev.id} dev={dev}></StoryCard>
                    ))
                }
            </div>
        </div>
    );
};

export default Stories;