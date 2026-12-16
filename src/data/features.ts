// What Molpylot does, area by area. Source: docs/reference/features.md of the Molpylot
// repository. Only what the released program exposes goes here: nothing frozen, nothing planned.

export interface FeatureArea {
  id: string;
  title: string;
  lead: string;
  points: string[];
  demo?: string; // slug of a video in videos.ts
}

export const areas: FeatureArea[] = [
  {
    id: 'preparation',
    title: 'Structure preparation',
    lead: 'From a PDB code to a complete, protonated, parameterized system, with a report of what was found and what was done.',
    points: [
      'Structure report: missing loops and side chains, chain breaks, clashes, disulfides',
      'Missing atoms and loops rebuilt, termini capped, selenomethionines converted',
      'Protonation states from PROPKA and hydrogen-bond network optimization',
      'Amber ff19SB with OPC water by default, or ff14SB; nucleic acids with OL21, OL15 and OL3',
      'N- and O-linked glycans with GLYCAM-06j',
      'Published parameters for the common cofactors: ATP, ADP, GTP, GDP, NAD(P)H, FAD, FMN, heme',
      'Modified amino acids and covalent ligands parameterized in their protein context',
    ],
    demo: 'membrane',
  },
  {
    id: 'parameters',
    title: 'Ligand and metal-site parameters',
    lead: 'Parameters for small molecules and metal centers, the most error-prone part of a set-up: each one can be inspected before it is used.',
    points: [
      'Bond orders and formal charges perceived from the 3D geometry; protonation states at a chosen pH',
      'OpenFF Sage with NAGL charges by default; GAFF2 through AmberTools',
      'RESP charges from a quantum-mechanical electrostatic potential (PySCF, on the GPU when there is one), fitted to one or several conformations',
      'A check of the charges against the quantum potential, with extra points for halogen σ-holes',
      'Torsion scans with quantum mechanics and refit of the dihedral terms',
      'Bonded models of metal sites: force constants from a quantum Hessian, charges from a capped model of the site, '
      + 'Lennard-Jones parameters of Li and Merz for the water model of the simulation',
      'A review of every ligand parameter before it is used',
    ],
  },
  {
    id: 'membranes',
    title: 'Membranes and solvation',
    lead: 'Lipid bilayers of mixed composition around a protein oriented in the membrane, or a water box with ions.',
    points: [
      'Membrane builder with the Lipid21 lipids: PC, PE, PS, PA and PG heads, chains from 12:0 to 22:6, cholesterol',
      'The lipid library of AmberTools when it is installed',
      'Orientation of the protein in the bilayer, shown in 3D before building',
      'Asymmetric leaflets and lipid mixtures by ratio',
      'Water models OPC, TIP3P, OPC3, TIP3P-FB, SPC/E and TIP4P-Ew; ions to neutralize the system and salt at a chosen concentration',
    ],
    demo: 'membrane',
  },
  {
    id: 'md',
    title: 'Molecular dynamics',
    lead: 'Equilibration and production as one protocol, run locally or written as a folder for another machine.',
    points: [
      'Equilibration built stage by stage from published presets: minimizations, heating ramps, restrained NVT and NPT runs',
      'Production with OpenMM, or inputs for GROMACS and Amber that run the same Langevin dynamics',
      'Replicas, checkpoints, restart and extension of a finished run',
      'Jobs for a cluster: a self-contained folder with its entries, parameters, inputs and run script',
      'An audit of the equilibration: temperature, density, energy plateau, RMSD drift',
      'A Materials and Methods text with its references, written with the inputs of every calculation',
    ],
  },
  {
    id: 'sampling',
    title: 'Enhanced sampling and free energies',
    lead: 'Biased simulations and alchemical free energies for processes that plain dynamics does not reach, with their convergence checks.',
    points: [
      'Steered MD, umbrella sampling with WHAM and bootstrap errors, Gaussian accelerated MD',
      'Well-tempered metadynamics, funnel restraints and path collective variables',
      'One library of collective variables, evaluated identically in analyses, in simulations and as PLUMED input',
      'Collective variables learned from an unbiased trajectory (Deep-TICA)',
      'Relative binding and hydration free energies with OpenFE: network planning, atom mappings, replica exchange',
      'MM-GBSA on trajectories and on docking poses',
    ],
    demo: 'fep',
  },
  {
    id: 'drug-discovery',
    title: 'Docking and drug discovery',
    lead: 'Structure-based and ligand-based design on the same ligand sets, from public data to ranked compounds.',
    points: [
      'Docking with AutoDock Vina: search box placed in 3D, ligand protonation states, ensemble docking on several conformations',
      'Poses built on the core of a reference ligand for a congeneric series',
      'Measured activities from files or from ChEMBL, PubChem, BindingDB and the Guide to Pharmacology',
      'QSAR models compared by scaffold cross-validation, with an applicability domain for every prediction',
      'Pharmacophores from active ligands, from a complex, from an empty pocket and from a trajectory',
      'Interaction fingerprints and 2D interaction diagrams',
    ],
    demo: 'docking',
  },
  {
    id: 'analysis',
    title: 'MD trajectory analysis',
    lead: 'More than thirty analyses that run in the background, keep their results with the entry and plot them linked to the 3D view.',
    points: [
      'RMSD, RMSF, radius of gyration, distances, hydrogen bonds, salt and water bridges, SASA, contacts, secondary structure',
      'PCA, TICA, clustering, self-organizing maps, Markov state models',
      'Correlation networks, communication paths and distance fluctuations',
      'Membranes: thickness maps, area per lipid, lipid contacts, pore profiles',
      'Cavity volumes, interfaces, alanine scanning',
      'Replicas analyzed together: their mean, their spread and each one; sets of simulations compared on the residues '
      + 'they share',
      'A click on a point of a plot shows its frame in the 3D view',
      'DCD, XTC, TRR, NetCDF and other trajectory formats, read without loading them in memory',
    ],
    demo: 'plots',
  },
  {
    id: 'visualization',
    title: 'Visualization and figures',
    lead: 'The interactive 3D view is also the figure editor: images and movies are rendered from what is on screen.',
    points: [
      'Lines, sticks, ball-and-stick, spheres, cartoons and molecular surfaces',
      'A selection language with distances, residues, chains and properties',
      'How a structure is drawn, listed step by step: each step can be edited or turned off, and the list written as '
      + 'a Python script or copied to other structures',
      'Labels, distance, angle and dihedral measurements, interaction dashes',
      'A publication look with outlines, and images at any resolution',
      'Movies of trajectories and of camera paths, as MP4 or WebM',
      'The whole session in one project file',
    ],
  },
  {
    id: 'sequences',
    title: 'Sequences, databases and literature',
    lead: 'Structures, annotations, related sequences and literature from public databases for the protein at hand; functional sites and conservation are shown on its 3D structure.',
    points: [
      'Structures from the Protein Data Bank and models from the AlphaFold database',
      'UniProt entries with their functional sites mapped on every chain that holds the protein',
      'BLAST searches, multiple alignments and conservation colored on the 3D view',
      'ChEMBL molecules and activities',
      'PubMed searches with abstracts',
    ],
  },
];

// How a language model works with Molpylot. Numbers: version 1.1.0 (profile_tools() of every profile of
// molpylot.mcp.server: 81, 128, 144 and 153 tools; molpylot.mcp.checking, molpylot.mcp.tracking).
export const agentPoints = [
  {
    title: 'The same tools as the menus',
    text: 'The Model Context Protocol server exposes the catalog the interface uses. An agent does not write scripts: it calls the tools a scientist would click.',
  },
  {
    title: 'Profiles that fit a context window',
    text: 'Four profiles (essential, simulation, analysis, drug design) offer from 81 to 153 tools; the others are found by searching.',
  },
  {
    title: 'Checks before and after',
    text: 'Preparations, simulations and free-energy steps are checked for physical validity. A finding comes back with a code, a level and a remedy.',
  },
  {
    title: 'A record of who did what',
    text: 'Every calculation keeps the tool, its arguments and who asked for it: the scientist, or which agent and model. The history of a project is exported as Markdown or CSV.',
  },
  {
    title: 'Windows filled in for review',
    text: 'An agent can prepare a window of the interface and leave the start button to the scientist.',
  },
  {
    title: 'Only the folders you allow',
    text: 'An agent reads and writes files only in the folders the scientist allows, and no tool runs code written by the model.',
  },
];
