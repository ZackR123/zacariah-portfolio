export const projects = [
  {
    title: 'Employee Database Management System',
    description:
      'A collaborative PERN-stack application for managing employee records, access levels, profiles, and dashboard information.',
    technologies: [
      'React',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'Axios',
      'JWT',
    ],
    role:
      'Frontend lead responsible for authentication workflows, protected routes, role-based navigation, search and sorting, dashboard statistics, profile editing, API integration, testing, and final QA.',
    status: 'Completed',
    image: `${import.meta.env.BASE_URL}images/EDMS-dashboard.png`,
    github: 'https://github.com/maxwellbalmer27-ship-it/CS-3122-EDMS',
    demo: '',
    collaborative: true,
  },
  {
    title: 'Antler Business Website',
    description:
      'A storefront in development for an antler-selling business, designed to present products, images, descriptions, and pricing in a clear responsive interface.',
    technologies: ['React', 'PostgreSQL', 'REST API', 'Image Hosting'],
    role:
      'Designing and developing the storefront, product presentation, image viewing experience, and planned product-management system.',
    status: 'In Development',
    image: `${import.meta.env.BASE_URL}images/antler-storefront.png`,
    github: 'https://github.com/ZackR123/antler-website',
    demo: '',
    collaborative: false,
  },
{
  title: 'Bay Wheels User Analysis',
  description:
    'A data analysis project comparing Ford GoBike and Lyft Bay Wheels rider behavior using combined rental and weather datasets from 2020.',
  technologies: [
    'SQL',
    'Tableau',
    'Data Cleaning',
    'Data Analysis',
    'Data Visualization',
  ],
  role:
    'Combined and prepared datasets using SQL filtering, UNION operations, CASE expressions, and joins. Built Tableau visualizations to compare ridership by time of day, data source, user type, and temperature, then summarized findings for a non-technical audience.',
  status: 'Completed',
  image: null,
  github: '',
  demo: '',
  collaborative: false,
},
]
