// The demo videos. Each one is a recording of the real application.
//
// `youtube` is the id of the video on YouTube (the part after `watch?v=`). While it is empty,
// the page plays the local file `public/videos/<file>`, which is not in the repository:
// fill in the id before publishing the site.

export interface DemoVideo {
  slug: string;
  title: string;
  summary: string;
  system: string;
  duration: string;
  steps: string[];
  file: string;
  youtube: string;
}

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
    file: 'membrane.mp4',
    youtube: '',
  },
  {
    slug: 'docking',
    title: 'Structure-based docking and MM-GBSA',
    summary:
      'Six inhibitors are docked into the EGFR kinase, their poses browsed in the pocket and rescored ' +
      'after a minimization in implicit solvent.',
    system: 'EGFR kinase · PDB 1M17',
    duration: '1:45',
    steps: [
      'Fetch and prepare the crystal complex',
      'Place the search box in 3D and dock the ligands with AutoDock Vina',
      'Browse the poses and their interactions in the pocket',
      'Minimize the poses and rescore them with MM-GBSA',
      'Click a point of the score plot to see its pose',
    ],
    file: 'docking.mp4',
    youtube: '',
  },
  {
    slug: 'ligand',
    title: 'Advanced ligand parameterization',
    summary:
      'Charges fitted to several conformations, an extra point that recovers the σ-hole of a chlorine, ' +
      'and a torsion refitted to its quantum-mechanical profile.',
    system: '4-chloro-N-ethylbenzamide',
    duration: '1:29',
    steps: [
      'Build the molecule from its SMILES',
      'Generate conformers and fit RESP charges to all of them',
      'Check the electrostatic potential and add an extra point on the halogen',
      'Scan a torsion with quantum mechanics and refit its terms',
    ],
    file: 'ligand.mp4',
    youtube: '',
  },
  {
    slug: 'metal',
    title: 'A bonded model for a metal site',
    summary:
      'The zinc site of carbonic anhydrase II with its bound inhibitor: coordination, donor states and ' +
      'a quantum-mechanical job written as a self-contained folder.',
    system: 'Carbonic anhydrase II · PDB 3HS4',
    duration: '0:50',
    steps: [
      'Fetch and prepare the enzyme with its inhibitor',
      'Inspect the coordination sphere and the donor states in 3D',
      'Choose how force constants and charges are derived',
      'Review the cost of the calculation and write the job folder',
    ],
    file: 'metal.mp4',
    youtube: '',
  },
  {
    slug: 'fep',
    title: 'Planning a relative binding free-energy campaign',
    summary:
      'Sixteen congeneric inhibitors of TYK2 become a perturbation network, with every atom mapping ' +
      'open to inspection in 2D and in the binding site.',
    system: 'TYK2 · 16 ligands',
    duration: '1:01',
    steps: [
      'Load the receptor and the ligand poses',
      'Plan the network, the atom mappings and the charges',
      'Review the perturbation graph and the protocol',
      'Inspect one edge: the mapped atoms in 2D and in 3D',
    ],
    file: 'fep.mp4',
    youtube: '',
  },
  {
    slug: 'metadynamics',
    title: 'Setting up well-tempered metadynamics',
    summary:
      'Alanine dipeptide from an empty session to a metadynamics run on its two backbone torsions, ' +
      'with the PLUMED input written for other engines.',
    system: 'Alanine dipeptide',
    duration: '1:05',
    steps: [
      'Build the capped peptide',
      'Assign the parameters and solvate it in explicit water',
      'Define the φ and ψ collective variables, shown in 3D',
      'Configure the bias and export the PLUMED input',
    ],
    file: 'metadynamics.mp4',
    youtube: '',
  },
  {
    slug: 'qsar',
    title: 'A QSAR model from public activity data',
    summary:
      'Measured activities on CDK2 are downloaded, cleaned and turned into a cross-validated model that ' +
      'predicts new inhibitors and gives the applicability domain of each prediction.',
    system: 'CDK2 · IC50 data',
    duration: '1:00',
    steps: [
      'Fetch the activity data from public databases',
      'Standardize, deduplicate and keep the homogeneous assays',
      'Compare the algorithms by scaffold cross-validation and train the best',
      'Predict new compounds with their applicability domain',
    ],
    file: 'qsar.mp4',
    youtube: '',
  },
];

// The video of the home page: the same channel, built by a language model over MCP while the scientist
// watches the session. It is shown only there, not in the list of the Demos page.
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
  file: 'membrane_mcp.mp4',
  youtube: '',
};
