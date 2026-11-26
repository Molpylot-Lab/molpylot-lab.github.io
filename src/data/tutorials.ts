// The tutorials of the user manual (molpylot/manual/src/t*.md in the Molpylot repository):
// titles, summaries, times and needs follow the manual (t00-tutorial-data.md). `href` is the page of the
// tutorial on this site (its body is in src/manual, written by scripts/sync_manual.py).

export interface Tutorial {
  n: number;
  title: string;
  short: string;
  text: string;
  minutes: number | null; // the time the manual gives; null where it gives none
  needs: string;
  href: string;
}

export const tutorials: Tutorial[] = [
  { n: 0, title: 'About the tutorials and their data', short: 'The tutorial data', text: 'Thirteen small complete projects, 30 to 90 minutes each. Their long simulations, already run, come in a data package with the journal version of the paper.', minutes: null, needs: 'Reading only', href: 'tutorials/00-tutorial-data/' },
  { n: 1, title: 'Your first simulation', short: 'A first simulation', text: 'Ubiquitin from the Protein Data Bank to a molecular dynamics simulation of your own.', minutes: 45, needs: 'Internet; a GPU makes the short run take minutes', href: 'tutorials/01-first-simulation/' },
  { n: 2, title: 'Importing a trajectory without its water', short: 'Importing trajectories', text: 'A simulation made elsewhere, loaded keeping only the part you need.', minutes: 30, needs: 'No GPU, no internet', href: 'tutorials/02-importing-trajectories/' },
  { n: 3, title: 'Replicas and trajectory analysis', short: 'Replicas and analysis', text: 'Five independent 1 µs simulations of ubiquitin analyzed together.', minutes: 40, needs: 'No GPU, no internet', href: 'tutorials/03-replicas-and-analysis/' },
  { n: 4, title: 'Plots in depth', short: 'Plots in depth', text: 'Three replicas of KRAS G12C with its covalent inhibitor, read plot against plot.', minutes: 40, needs: 'No GPU, no internet', href: 'tutorials/04-plots-in-depth/' },
  { n: 5, title: 'A protein–ligand complex', short: 'A protein–ligand complex', text: 'HIV-1 protease with indinavir: protonation, ligand chemistry, parameters, simulation and MM-GBSA.', minutes: 90, needs: 'Internet; a GPU makes the short run take minutes', href: 'tutorials/05-protein-ligand-complex/' },
  { n: 6, title: 'Running jobs on a cluster', short: 'Jobs on a cluster', text: 'A job folder written, run, interrupted, resumed, extended and brought back.', minutes: 45, needs: 'A cluster helps but is not required', href: 'tutorials/06-jobs-on-a-cluster/' },
  { n: 7, title: 'Metal sites: bonded and nonbonded models', short: 'Metal sites', text: 'The zinc site of carbonic anhydrase II described in two ways.', minutes: 60, needs: 'Internet, no GPU', href: 'tutorials/07-metal-sites/' },
  { n: 8, title: 'Membranes and membrane proteins', short: 'Membranes', text: 'Building lipid bilayers and a receptor in a membrane, and analyzing them.', minutes: 60, needs: 'No GPU, no internet', href: 'tutorials/08-membranes/' },
  { n: 9, title: 'Enhanced sampling on alanine dipeptide', short: 'Enhanced sampling', text: 'Metadynamics, accelerated MD, umbrella sampling and steered MD on the textbook system.', minutes: 90, needs: 'A GPU only for the short run of your own', href: 'tutorials/09-enhanced-sampling/' },
  { n: 10, title: 'Relative binding free energies with FEP', short: 'Relative free energies', text: 'Planning a campaign on 16 inhibitors of the kinase TYK2, then reading the finished one.', minutes: 60, needs: 'No GPU: nothing is simulated', href: 'tutorials/10-relative-fep/' },
  { n: 11, title: 'Docking and ligand-based design', short: 'Docking and ligand-based design', text: 'HIV-1 protease inhibitors docked with AutoDock Vina, rescored, and a ligand-based model.', minutes: null, needs: 'A CPU is enough', href: 'tutorials/11-docking-and-drug-discovery/' },
  { n: 12, title: 'Sequences, mutations and structure comparison', short: 'Sequences and structures', text: 'The open and closed states of adenylate kinase.', minutes: 45, needs: 'Internet, no GPU', href: 'tutorials/12-sequences-and-structures/' },
  { n: 13, title: 'Driving Molpylot from an AI agent', short: 'AI agents', text: 'An agent calls the same tools as the menus through the Model Context Protocol.', minutes: 40, needs: 'An MCP client, no GPU', href: 'tutorials/13-ai-agents-mcp/' },
];

export const tutorial = (n: number): Tutorial => {
  const found = tutorials.find((item) => item.n === n);
  if (!found) throw new Error(`No tutorial ${n}`);
  return found;
};
