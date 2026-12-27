/**
 * Site-wide personal details. Optional fields stay undefined until real
 * content exists; components render nothing for them.
 */
export interface HeroNumber {
  value: string;
  caption: string;
  /** Id of the role entry (file name in src/content/roles) this number comes from. */
  role: string;
}

export interface Profile {
  name: string;
  initials: string;
  claim: string;
  intro: string;
  location: string;
  availability?: string;
  /** Path under /public, e.g. "/cv/ismam-hussain-khan-cv.pdf". */
  cvUrl?: string;
  email: string;
  linkedin: string;
  github: string;
  heroNumbers: HeroNumber[];
}

export const profile: Profile = {
  name: 'Ismam Hussain Khan',
  initials: 'IK',
  claim: 'I make messy data usable, then build models on it.',
  intro:
    "I'm a Master's student in Artificial Intelligence at FAU Erlangen-Nürnberg. I've worked on data quality at Siemens Healthineers, on software and databases at Fraunhofer IIS, and now on finance data at Siemens Energy.",
  location: 'Erlangen, Germany',
  email: 'ishmam.hussain.khan07@gmail.com',
  linkedin: 'https://linkedin.com/in/ismam-hussain-khan',
  github: 'https://github.com/ishmam367',
  heroNumbers: [
    { value: '1M+', caption: 'customer records monitored weekly in two Power BI dashboards', role: 'siemens-healthineers' },
    { value: '260+ hours', caption: 'of manual review saved with a Python matching workflow', role: 'siemens-healthineers' },
    { value: '15%', caption: 'improvement in overall data quality', role: 'siemens-healthineers' },
    { value: '60+ tables', caption: 'in a PostgreSQL schema I modelled from 100+ XML files', role: 'fraunhofer-iis' },
  ],
};
