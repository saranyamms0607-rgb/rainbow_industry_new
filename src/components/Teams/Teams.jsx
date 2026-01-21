import React from 'react';
import './Teams.css';

const TeamMember = ({ name, role, initials }) => (
    <div className="team-card">
        <div className="member-avatar">
            {initials}
        </div>
        <h3 className="member-name">{name}</h3>
        <p className="member-role">{role}</p>
    </div>
);

const Teams = () => {
    const members = [
        { name: 'John Doe', role: 'CEO & Founder', initials: 'JD' },
        { name: 'Jane Smith', role: 'Chief Designer', initials: 'JS' },
        { name: 'Mike Johnson', role: 'Production Head', initials: 'MJ' },
        { name: 'Sarah Lee', role: 'Marketing Lead', initials: 'SL' }
    ];

    return (
        <section id="teams" className="teams-section">
            <div className="container">
                <h2 className="section-title">Our Team</h2>
                <div className="teams-grid">
                    {members.map((member, index) => (
                        <TeamMember key={index} {...member} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Teams;
