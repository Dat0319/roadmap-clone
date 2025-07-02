import { Github, Linkedin, Mail, Twitter } from 'lucide-react';

interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
  social: {
    github?: string;
    linkedin?: string;
    twitter?: string;
    email?: string;
  };
}

interface TeamMemberCardProps {
  member: TeamMember;
}

export function TeamMemberCard({ member }: TeamMemberCardProps) {
  return (
    <div className='bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow'>
      {/* Profile Image */}
      <div className='flex justify-center mb-4'>
        <img
          src={member.image || '/placeholder.svg'}
          alt={member.name}
          className='w-24 h-24 rounded-full object-cover border-4 border-slate-100 dark:border-slate-700'
        />
      </div>

      {/* Member Info */}
      <div className='text-center mb-4'>
        <h3 className='text-xl font-semibold text-slate-900 dark:text-white mb-1'>
          {member.name}
        </h3>
        <p className='text-purple-600 dark:text-purple-400 font-medium mb-3'>
          {member.role}
        </p>
        <p className='text-slate-600 dark:text-slate-400 text-sm leading-relaxed'>
          {member.bio}
        </p>
      </div>

      {/* Social Links */}
      <div className='flex justify-center space-x-3'>
        {member.social.github && (
          <a
            href={member.social.github}
            target='_blank'
            rel='noopener noreferrer'
            className='p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 transition-colors'
          >
            <Github className='h-5 w-5' />
          </a>
        )}
        {member.social.linkedin && (
          <a
            href={member.social.linkedin}
            target='_blank'
            rel='noopener noreferrer'
            className='p-2 text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors'
          >
            <Linkedin className='h-5 w-5' />
          </a>
        )}
        {member.social.twitter && (
          <a
            href={member.social.twitter}
            target='_blank'
            rel='noopener noreferrer'
            className='p-2 text-slate-500 hover:text-blue-400 dark:text-slate-400 dark:hover:text-blue-300 transition-colors'
          >
            <Twitter className='h-5 w-5' />
          </a>
        )}
        {member.social.email && (
          <a
            href={`mailto:${member.social.email}`}
            className='p-2 text-slate-500 hover:text-red-500 dark:text-slate-400 dark:hover:text-red-400 transition-colors'
          >
            <Mail className='h-5 w-5' />
          </a>
        )}
      </div>
    </div>
  );
}
