import React from 'react'
import { useI18n } from '../../i18n/useI18n';

const OurTeam = () => {
  const { t } = useI18n();
     const team = [
      { name: 'Mohamed Taha Hagag', role: 'CEO & The Owner of The Website', image: 'https://i.postimg.cc/0jgK1nnz/motaha2.jpg'},
    ];
  return (
     <section className="py-16 px-4 bg-[var(--bg-light)]" data-name="our-team" data-file="components/OurTeam.js">
        <div className="max-w-6xl mx-auto">
          <h2 className="mb-12 text-3xl font-bold text-center">{t("Meet Our Team")}</h2>
          <div className="items-center justify-center grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member, index) => (
              <div key={index} className="text-center">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="object-cover w-32 h-32 mx-auto mb-4 rounded-full shadow-lg"
                />
                <h3 className="mb-1 text-xl font-semibold">{member.name}</h3>
                <p className="text-[var(--text-light)]">{t(member.role)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
  )
}

export default OurTeam