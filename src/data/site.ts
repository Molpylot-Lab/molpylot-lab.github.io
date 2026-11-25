// Facts about Molpylot shown on the site. Each number has a source in the Molpylot
// repository: update them at every release, never by estimate (see AGENTS.md).

export const site = {
  name: 'Molpylot',
  tagline: 'A shared workspace for scientists and AI agents in molecular simulation',
  description:
    'Molpylot is a molecular-modeling suite for structure preparation, parameterization, molecular dynamics, ' +
    'free energies, docking and trajectory analysis: a desktop application, an MCP server for language models ' +
    'and a Python library, from one code base.',
  // CITATION.cff
  version: '0.19.1',
  released: '2026-11-20',
  author: 'Stefano Motta',
  affiliation: 'University of Milano-Bicocca',
  copyright: 'Università degli Studi di Milano-Bicocca',
  // First year of the copyright notice: the footer shows "2026", then "2026–<year of the build>".
  copyrightSince: 2026,
  github: 'https://github.com/Molpylot-Lab',
  // Where problems and suggestions go: the issues of the repository of the releases, the one everybody can
  // open (the same address as ISSUES in molpylot/gui/report_dialog.py).
  issues: 'https://github.com/Molpylot-Lab/releases/issues',
  // The one address for every question: courses, licenses, collaborations (COMMERCIAL-LICENSE.md).
  contact: 'stefano.motta@unimib.it',
  // The preprint, on bioRxiv since 2026-11-24. Replace with the journal article when it is published.
  preprintUrl: 'https://doi.org/10.64898/2026.11.24.768932',
  preprintDoi: '10.64898/2026.11.24.768932',
  preprintId: 'bioRxiv 2026.11.24.768932',
  paperAuthors: ['Stefano Motta', 'Anna Ranaudo', 'Lara Callea', 'Gianluca Santini'],
  paperTitle: 'Molpylot: a shared workspace for human–AI collaboration in molecular simulation',
  // Set when release 1.0 publishes the packages; the Get page shows "coming with 1.0" until then.
  downloadsUrl: '',
};

// molpylot.mcp.server.tools_by_area() and TOOL_GROUPS, version 0.19.1 (the same numbers as src/data/manual.json).
export const stats = [
  { value: '256', label: 'tools in one catalog' },
  { value: '32', label: 'areas, from preparation to figures' },
  { value: '3', label: 'ways in: GUI, agent, Python' },
  { value: '3', label: 'platforms: Linux, macOS, Windows' },
];

export const nav = [
  { href: 'features/', label: 'Features' },
  { href: 'demos/', label: 'Demos' },
  { href: 'tutorials/', label: 'Tutorials' },
  { href: 'docs/', label: 'Docs' },
  { href: 'teaching/', label: 'Teaching' },
  { href: 'paper/', label: 'Paper' },
];

// The open-source engines Molpylot is built on or writes inputs for.
export const engines = [
  'OpenMM', 'RDKit', 'OpenFF', 'PySCF', 'ParmEd', 'AutoDock Vina', 'OpenFE', 'PLUMED', 'MDAnalysis', 'AmberTools',
];
