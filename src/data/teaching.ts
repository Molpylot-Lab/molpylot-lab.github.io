// The Teaching page. Every statement traces to the Molpylot repository:
// the tutorials and their data (manual t00), physical checks (manual 18-settings),
// the Python console and the record of who asked for a
// calculation (manual 17-databases-and-mcp, 01-projects-and-files), the agent's tools,
// windows and folders (docs/reference/mcp-server.md), the license (LICENSE).
// The stages are a suggestion built from those facts, not a course that exists.

export const reasons = [
  {
    title: 'No tool chain to set up',
    text: 'One program from the PDB code to the figure, the same on the Windows, macOS and Linux computers of a lab. No chain of tools to install, and no file conversions between them.',
  },
  {
    title: 'The long simulations are already run',
    text: 'A data package of simulations computed with Molpylot, microseconds of them, comes with the journal version of the paper: a two-hour session then analyzes five replicas of 1 µs instead of waiting days for one. Until then the tutorials run on simulations of your own.',
  },
  {
    title: 'An ordinary computer is enough',
    text: 'No tutorial needs a GPU for its analyses. The short runs that students make themselves take minutes on a GPU; longer runs can go to the department’s cluster as job folders.',
  },
  {
    title: 'Checks that explain the error',
    text: 'Physical checks run before and after every step. A finding says what is wrong, how serious it is and which tool fixes it; an error stops the step before it gives a meaningless result.',
  },
  {
    title: 'Systems from research',
    text: 'The tutorials work on real cases: KRAS G12C with its covalent inhibitor, HIV-1 protease with indinavir, the zinc site of carbonic anhydrase II, a receptor in a membrane, 16 inhibitors of the kinase TYK2.',
  },
  {
    title: 'Code only when the course wants it',
    text: 'Nothing needs a script. For a course in scientific computing, every tool of the menus is also a Python function in the console built into the window, checked the same way.',
  },
];




// Learn by doing, then delegate: the three stages of the Teaching page.
export const stages = [
  {
    who: 'Student works',
    title: 'Learn by doing',
    text: 'Students prepare, simulate and analyze through the windows, and make the choices of a real study: which protonation states, which force field, how long a run, which analysis. The manual inside the program (F1) explains each one.',
  },
  {
    who: 'Agent works, student watches',
    title: 'Watch an agent do it',
    text: 'An AI agent connected to the same session repeats a step the student already knows. It works in the student’s window with the tools of the menus, each step appears as it happens, and the student can ask why: the agent answers from Molpylot’s documentation.',
  },
  {
    who: 'Agent works, student decides',
    title: 'Delegate what you know',
    text: 'The student hands over the steps already mastered, such as the same analysis on every replica or a set of figures, and keeps the decisions. An agent can also fill in a window and leave the start button to the student.',
  },
];

