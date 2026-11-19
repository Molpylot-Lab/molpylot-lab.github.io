// The Teaching page. Every statement traces to the Molpylot repository:
// the tutorials and their data (manual t00), physical checks (manual 18-settings),
// the Python console and the record of who asked for a
// calculation (manual 17-databases-and-mcp, 01-projects-and-files), the license (LICENSE).
// The tracks and formats are suggestions built from those tutorials, not courses that exist.

export const reasons = [
  {
    icon: 'M4 6h16M4 12h16M4 18h16M8 6v12',
    title: 'Lab time goes to the science',
    text: 'One program from the PDB code to the figure, the same on the Windows, macOS and Linux computers of a lab. No chain of tools to install, and no file conversions between them.',
  },
  {
    icon: 'M12 3v12M7 10l5 5 5-5M4 19h16',
    title: 'The long simulations are already run',
    text: 'The tutorials come with a data package of simulations computed with Molpylot, microseconds of them. A two-hour session analyzes five replicas of 1 µs instead of waiting days for one.',
  },
  {
    icon: 'M3 5h18v11H3zM8 20h8M12 16v4',
    title: 'An ordinary computer is enough',
    text: 'No tutorial needs a GPU for its analyses. The short runs that students make themselves take minutes on a GPU; longer runs can go to the department’s cluster as job folders.',
  },
  {
    icon: 'M12 3l9 16H3zM12 10v4M12 17h.01',
    title: 'Mistakes that teach',
    text: 'Physical checks run before and after every step. A finding says what is wrong, how serious it is and which tool fixes it; an error stops the step before it gives a meaningless result.',
  },
  {
    icon: 'M12 3l7.8 4.5v9L12 21l-7.8-4.5v-9z',
    title: 'Systems from research',
    text: 'The tutorials work on real cases: KRAS G12C with its covalent inhibitor, HIV-1 protease with indinavir, the zinc site of carbonic anhydrase II, a receptor in a membrane, 16 inhibitors of the kinase TYK2.',
  },
  {
    icon: 'M8 8l-4 4 4 4M16 8l4 4-4 4M13 5l-2 14',
    title: 'From clicks to code',
    text: 'Every tool of the menus is a Python function in the console built into the window, checked the same way. A course can move from the menus to scripts without changing program.',
  },
];

export const loop = [
  {
    title: 'See',
    text: 'The 3D view, the sequence and the plots are linked: click a point of a plot and the 3D view goes to that frame or that residue.',
  },
  {
    title: 'Do',
    text: 'Each step is a window whose defaults follow a published protocol, explained in the manual inside the program (F1).',
  },
  {
    title: 'Check',
    text: 'Physical checks run before and after each step; a finding comes with a code, a level and a remedy.',
  },
  {
    title: 'Report',
    text: 'Each calculation writes its Materials and Methods with the references, and every entry keeps the history of the calculations that made it.',
  },
];

// Suggested paths through the tutorials (numbers of tutorials.ts).
export const tracks = [
  {
    title: 'Structural biology and bioinformatics',
    topics: 'Sequences and homologs, conformational change, flexibility, reading a trajectory.',
    tutorials: [12, 1, 3, 4],
  },
  {
    title: 'Molecular biophysics',
    topics: 'Ensembles and replicas, convergence, lipid bilayers, free-energy surfaces and enhanced sampling.',
    tutorials: [1, 3, 8, 9],
  },
  {
    title: 'Drug design and medicinal chemistry',
    topics: 'Binding modes, protonation of ligands, docking and rescoring, QSAR models, relative free energies.',
    tutorials: [5, 11, 10],
  },
  {
    title: 'Computational and bioinorganic chemistry',
    topics: 'Force fields, quantum-derived parameters, models of a zinc site, sampling methods.',
    tutorials: [7, 9, 10],
  },
  {
    title: 'Scientific computing and AI',
    topics: 'File formats and trajectories, jobs on a cluster, reproducible records, language-model agents.',
    tutorials: [2, 6, 13],
  },
];

export const formats = [
  {
    label: 'One lab session',
    span: '2–3 hours',
    text: 'The first tutorial takes a protein from the Protein Data Bank to a short simulation of its own in 45 minutes; the third analyzes five microsecond replicas in 40.',
  },
  {
    label: 'A course module',
    span: 'a few weeks',
    text: 'A track of tutorials, then a small project on a protein the students choose. Nothing in the tutorials depends on the data package: the same steps work on any structure or trajectory.',
  },
  {
    label: 'Theses and internships',
    span: 'months',
    text: 'The program of the course is the program of research: jobs for the cluster, the record of every calculation in the project, and a Materials and Methods for every run of the thesis.',
  },
];

export const aiPoints = [
  {
    title: 'Watch it work',
    text: 'An agent connected through the MCP server acts in the student’s own window: every step appears as it happens.',
  },
  {
    title: 'Ask why',
    text: 'The agent answers how and why questions from Molpylot’s own documentation, the reference of every tool and the workflow guides.',
  },
  {
    title: 'Prepared, not started',
    text: 'An agent can fill in a window of the interface and leave the start button to the student, who reads every setting first.',
  },
  {
    title: 'Know who did what',
    text: 'The project keeps, for every calculation, whether it came from the menus, the Python console or an agent, and which model the agent named.',
  },
  {
    title: 'The same checks',
    text: 'An agent’s steps pass the same physical checks as a student’s, and get the same findings back.',
  },
  {
    title: 'Learned in 40 minutes',
    text: 'The thirteenth tutorial connects a client, has an agent analyze three replicas and reads the record of what it did.',
  },
];
