// Facts about Molpylot shown on the site. Each number has a source in the Molpylot
// repository: update them at every release, never by estimate (see AGENTS.md).

export const site = {
  name: 'Molpylot',
  tagline: 'A shared workspace for scientists and AI agents in molecular simulation',
  description:
    'Molpylot is a molecular modeling suite for structure preparation, parameterization, molecular dynamics, ' +
    'free energies, docking and trajectory analysis: a desktop application, an MCP server for language models ' +
    'and a Python library, from one code base.',
  // The version of the packages (CITATION.cff of the release that published them). Packages are published
  // only when the first number changes: the versions in between reach an installed Molpylot as code updates,
  // offered at start-up, and the site does not announce them.
  version: '1.0.0',
  released: '2026-11-26',
  author: 'Stefano Motta',
  affiliation: 'University of Milano-Bicocca',
  copyright: 'Università degli Studi di Milano-Bicocca',
  // First year of the copyright notice: the footer shows "2026", then "2026–<year of the build>".
  copyrightSince: 2026,
  github: 'https://github.com/Molpylot-Lab',
  // Where problems and suggestions go: the issues of the repository of the releases, the one everybody can
  // open (the same address as ISSUES in molpylot/gui/report_dialog.py).
  issues: 'https://github.com/Molpylot-Lab/releases/issues',
  // The visit counter of the site: GoatCounter, account `molpylot`, its script served from this site
  // (public/count.js). It sets no cookies and keeps no personal data; the footer says so on every page and the
  // privacy notice says what it receives (see "Privacy" in AGENTS.md).
  counter: 'https://molpylot.goatcounter.com/count',
  // The one address for every question: courses, licenses, collaborations (COMMERCIAL-LICENSE.md).
  contact: 'stefano.motta@unimib.it',
  // The preprint, on bioRxiv since 2026-11-24. Replace with the journal article when it is published.
  preprintUrl: 'https://doi.org/10.64898/2026.11.24.768932',
  preprintDoi: '10.64898/2026.11.24.768932',
  preprintId: 'bioRxiv 2026.11.24.768932',
  paperAuthors: ['Stefano Motta', 'Anna Ranaudo', 'Lara Callea', 'Gianluca Santini'],
  paperTitle: 'Molpylot: a shared workspace for human–AI collaboration in molecular simulation',
  // The packages are the files of the latest release of the repository of the releases; its README has the
  // written steps of the installation.
  downloadsUrl: 'https://github.com/Molpylot-Lab/releases/releases/latest',
  installNotes: 'https://github.com/Molpylot-Lab/releases#install',
};

// The packages of the release: the names and the sizes of its files
// (gh release view v<version> -R Molpylot-Lab/releases --json assets). What each one runs on is in
// docs/install/packages-and-updates.md of the Molpylot repository.
export const packages = [
  { platform: 'Windows', text: 'Windows 10 and 11, as a native program.', file: 'Molpylot-1.0.0-windows-x64.zip', size: '1.3 GB' },
  { platform: 'Linux', text: 'Desktops, workstations, servers and clusters with x86-64 processors: RHEL 8, Ubuntu 20.04 and newer.', file: 'Molpylot-1.0.0-linux-x86_64.tar.gz', size: '1.4 GB' },
  { platform: 'macOS', text: 'macOS 13.3 or newer, on Apple Silicon.', file: 'Molpylot-1.0.0-macos-arm64.tar.gz', size: '0.85 GB' },
].map((item) => ({ ...item, href: `https://github.com/Molpylot-Lab/releases/releases/download/v${site.version}/${item.file}` }));

// The tools and the areas of the reference of the manual, version 1.1.0 (`tools` and `toolGroups` of
// src/data/manual.json). molpylot.mcp.server.tools_by_area() counts four more, which belong to the server
// and not to the catalog of the menus: find_tools, list_jobs, get_job, cancel_job.
export const stats = [
  { value: '258', label: 'tools in one catalog' },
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
