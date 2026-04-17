import React from 'react';
import { Card, CardContent } from './ui/card';

const Team: React.FC = () => {
  const teamMembers = [
    {
      id: '1',
      name: 'Ibrahim Joseph Bumba',
      role: 'CEO & Founder',
      experience: 'Founder',
      specialty: 'Business Leadership & Vision',
      image: '/Joseph Bumba CEO.png'
    },
    {
      id: '2',
      name: 'Samuel Ibrahim Bumba',
      role: 'Senior Barber',
      experience: '10+ years',
      specialty: 'Classic cuts, Modern fades',
      image: '/Samuel Ibrahim Bumba.JPG'
    },
    {
      id: '3',
      name: 'Abel Oliver',
      role: 'Barber Stylist',
      experience: '7+ years',
      specialty: 'Trendy cuts, Hair design',
      image: '/bza nani pic.JPG'
    }
  ];

  return (
    <section id="team" className="scroll-mt-20 bg-gray-50 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet Our Expert Team</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our skilled barbers bring years of experience and passion to deliver exceptional grooming services at Cooperate Barbers
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {teamMembers.map((member) => (
            <Card key={member.id} className="bg-white shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="mx-auto mb-4 h-32 w-32 overflow-hidden rounded-full border-4 border-brand-accent/40 shadow-lg">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover object-center"
                    loading="eager"
                  />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{member.name}</h3>
                <p className="mb-2 font-medium text-brand-primary">{member.role}</p>
                <p className="text-sm text-gray-600 mb-2">{member.experience} experience</p>
                <p className="text-sm text-gray-500">{member.specialty}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;