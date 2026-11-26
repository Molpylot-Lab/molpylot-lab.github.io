// The videos of the site. Each one is a recording of the real application.
//
// All of them are on YouTube, and a video that is not there is not on the site: `youtube` is the id of the
// video (the part after `watch?v=`). The repository holds only the covers, `src/assets/posters/<slug>.png`:
// the same image the video has on YouTube. `duration` is the one YouTube gives.

export interface Video {
  slug: string;
  title: string;
  summary: string;
  duration: string;
  youtube: string;
}

export interface DemoVideo extends Video {
  system: string;
  steps: string[];
}

// The video of the home page: the channel of the first demo, built by a language model over MCP while the
// scientist watches the session.
export const heroVideo: DemoVideo = {
  slug: 'membrane-mcp',
  title: 'A membrane system built through natural language',
  summary:
    'A scientist writes three requests to a language model connected over MCP to the live session. The model ' +
    'fetches the KcsA channel, prepares it and embeds it in a mixed bilayer; every tool call acts on the session ' +
    'shown in the window.',
  system: 'KcsA channel · PDB 1BL8',
  duration: '1:18',
  steps: [
    'Ask for the structure and its preparation: capped termini, pH 7, restrained minimization',
    'Check the orientation and build a POPE:POPG:cardiolipin bilayer (70:20:10) with 0.15 M KCl',
    'Hide the intermediate entries',
    'Inspect the channel in its membrane',
  ],
  youtube: 'tLLioGQ5TPQ',
};

// The demos, in the order of a project: build the system (by hand, then through an agent), run the
// calculations, read the results. The Demos page lists them in this order.
export const videos: DemoVideo[] = [
  {
    slug: 'membrane',
    title: 'From a PDB code to a membrane simulation',
    summary:
      'A potassium channel goes from the Protein Data Bank to a membrane system ready for molecular dynamics, ' +
      'in four steps of the graphical interface.',
    system: 'KcsA channel · PDB 1BL8',
    duration: '1:22',
    steps: [
      'Fetch the structure from the Protein Data Bank',
      'Repair, protonate at pH 7 and assign the force fields',
      'Orient the protein and choose the lipids from the catalog',
      'Set up the equilibration and the production run',
    ],
    youtube: 'Kj6pYxP2ly4',
  },
  heroVideo,
  {
    slug: 'docking',
    title: 'Structure-based docking and MM-GBSA',
    summary:
      'Six inhibitors are docked into the EGFR kinase, their poses browsed in the pocket and rescored ' +
      'after a minimization in implicit solvent.',
    system: 'EGFR kinase · PDB 1M17',
    duration: '1:32',
    steps: [
      'Fetch and prepare the crystal complex',
      'Place the search box in 3D and dock the ligands with AutoDock Vina',
      'Browse the poses and their interactions in the pocket',
      'Minimize the poses and rescore them with MM-GBSA',
      'Click a point of the score plot to see its pose',
    ],
    youtube: 'XhXl7cDgNcI',
  },
  {
    slug: 'fep',
    title: 'Planning a relative binding free-energy campaign',
    summary:
      'Sixteen congeneric inhibitors of TYK2 become a perturbation network, with every atom mapping ' +
      'open to inspection in 2D and in the binding site.',
    system: 'TYK2 · 16 ligands',
    duration: '1:02',
    steps: [
      'Load the receptor and the ligand poses',
      'Plan the network, the atom mappings and the charges',
      'Review the perturbation graph and the protocol',
      'Inspect one edge: the mapped atoms in 2D and in 3D',
    ],
    youtube: 'BzI0QdgUQQY',
  },
  {
    slug: 'trajectories',
    title: 'Loading large trajectories and replicas',
    summary:
      'A 2 GB trajectory of a receptor in its membrane is read without the water, one frame in 25, and plays ' +
      'as a dry system. Three replicas of ubiquitin are then loaded together, grouped as one set and aligned.',
    system: 'A2A receptor in POPC · ubiquitin, 3 replicas',
    duration: '1:16',
    steps: [
      'Open the solvated membrane system: 114,842 atoms',
      'Load its 2 GB trajectory, dropping the water while reading and keeping one frame in 25',
      'Load three replicas of ubiquitin: one entry each, grouped as a replica set',
      'Align the replicas on their Cα atoms and play them together',
    ],
    youtube: 'ScNDpJgqcKw',
  },
  {
    slug: 'plots',
    title: 'Plots linked to the 3D structure',
    summary:
      'Radius of gyration, RMSD, secondary structure and RMSF of three ubiquitin replicas, on plots where a ' +
      'click on a point shows its frame in the 3D view. The figure is then sized to a journal column and ' +
      'exported with its data.',
    system: 'Ubiquitin · 3 replicas',
    duration: '1:43',
    steps: [
      'Compute the radius of gyration and the RMSD of the three replicas',
      'Switch between stacked and overlaid replicas, moving averages and distributions; color the RMSD points by radius of gyration',
      'Click a time point to move all the replicas to that frame, or the point of one replica to see it alone',
      'Secondary structure and RMSF per residue: color the structure by RMSF and add the helix fraction on a second axis',
      'Set the figure to an 89 mm column and export the image and the CSV data',
    ],
    youtube: '79RD_yEgZJk',
  },
  {
    slug: 'membrane-analysis',
    title: 'Membrane properties, pockets and interactions',
    summary:
      'The trajectory of the A2A receptor bound to ZM241385 in a POPC bilayer is analyzed from the membrane ' +
      'inwards: thickness and lipids around the protein, the volume of the binding pocket, the salt bridges and ' +
      'the hydrogen bonds of the ligand.',
    system: 'A2A receptor with ZM241385 · PDB 4EIY',
    duration: '1:19',
    steps: [
      'Map the thickness of the bilayer around the receptor',
      'Count the lipid contacts around the transmembrane helices and compute the order parameters of the POPC chains',
      'Follow the volume of the binding pocket frame by frame and draw the cavity in 3D, colored by the chemistry around it',
      'Read the tables of salt bridges and of ligand–receptor hydrogen bonds: a click on a row shows the interaction in 3D',
    ],
    youtube: 'CBkafOcpTu0',
  },
  {
    slug: 'landscapes',
    title: 'Conformational landscapes and the frames of a basin',
    summary:
      'A principal component analysis of three ubiquitin replicas is turned into a population landscape, and ' +
      'the frames of one basin are selected on the plot and exported as a trajectory of their own. The ' +
      'conformations are then clustered, and the distance fluctuations show which residues move together.',
    system: 'Ubiquitin · 3 replicas',
    duration: '2:08',
    steps: [
      'Compute the PCA of the Cα atoms over the three replicas; click a point to see its frame',
      'Turn the projection into a −kT ln P landscape on a 20 × 20 grid',
      'Select a basin on the plot: its frames become a new trajectory entry, exported as XTC',
      'Cluster the conformations, look at the representative of each cluster and color the landscape by cluster',
      'Compute the distance fluctuations of residues 1–70 and draw the coordinated pairs in 3D',
    ],
    youtube: '56tiXPvoqx0',
  },
];

// The installation videos of the Get page, in the order of its platform cards; the last one is a server
// without a display.
export const installVideos: Video[] = [
  {
    slug: 'install-windows',
    title: 'Windows',
    summary:
      'The package is unpacked and Molpylot.exe started; the Start menu shortcut and the terminal commands are ' +
      'added, AmberTools is installed from Help → Components… and an AI client is connected to the MCP server.',
    duration: '2:20',
    youtube: 'cVLQbVPe5p8',
  },
  {
    slug: 'install-linux',
    title: 'Linux',
    summary:
      'The package is unpacked, the desktop launcher and the terminal commands are installed, AmberTools is ' +
      'added from Help → Components… and an AI client is connected to the MCP server.',
    duration: '1:37',
    youtube: 'qmgkdyMb-54',
  },
  {
    slug: 'install-macos',
    title: 'macOS (Apple Silicon)',
    summary:
      'First start from the unpacked package, Molpylot added to the Applications folder with its terminal ' +
      'commands, AmberTools from Help → Components… and an AI client connected to the MCP server.',
    duration: '1:46',
    youtube: '2cIxPBSId64',
  },
  {
    slug: 'install-server',
    title: 'Linux server or cluster',
    summary:
      'Without a display, from the terminal: the package is downloaded with curl, the license accepted on the ' +
      'command line, AmberTools, OpenFE and GPU quantum chemistry added with one command, and the installation ' +
      'checked with molpylot doctor --server.',
    duration: '1:20',
    youtube: 'YAnlp5kdm5I',
  },
];
