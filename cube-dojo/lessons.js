// Solving is the eight steps in method.js. These are the sequences behind it, plus extras.
// Order and effect are worked out by cube.js, not typed in here.
const LESSONS = [
  ['Used to solve', [
    ['Righty', "R U R' U'", 'step 3'], ['Edge right', "U R U' R' U' F' U F", 'step 4'], ['Edge left', "U' L' U L U F U' F'", 'step 4'], ['Yellow cross', "F R U R' U' F'", 'step 5'],
    ['Sune', "R U R' U R U2 R' U", 'step 6'], ['3 corners', "U R U' L' U R' U' L", 'step 7'], ['Twister', "R' D' R D", 'step 8'],
  ]],
  ['Shortcuts', [
    ['3 edges', "M' U' M U2 M' U' M"], ['Swap 4', "M2 U M2 U2 M2 U M2"], ['Hammer', "R' F R F'"], ['Swap 2+2', "R U R' U' R' F R2 U' R' U' R U R' F'"],
    ['Twist 2', "R' D' R D R' D' R D U D' R' D R D' R' D R U'"], ['Flip 2', "M' U M' U M' U2 M U M U M U2"],
  ]],
  ['Pretty', [
    ['Checkers', 'M2 E2 S2'], ['Dots', "U D' R L' F B' U D'"], ['Cube in cube', "F L F U' R U F2 L2 U' L' B D' B' L2 U"], ['Superflip', "U R2 F B R B2 R U2 L B2 R U' D' R2 F R' L B2 U2 F2"],
  ]],
  ['Long loops', [
    ['Two turns', 'R U'], ['Back and forth', "R U'"], ['Longest', "R U2 D' B D'"],
  ]],
];
// The eight steps: name, goal, buttons for the sequences
const STEPS = [
  ['Daisy', '4 white edges around the yellow centre', []],
  ['White cross', 'Match each side colour, then turn that side twice', []],
  ['White corners', 'Corner above its gap, gap at front right. Repeat', [['corner', 'Righty']]],
  ['Middle edges', 'Edge at the front, colours matching. Send it left or right', [['left', '← Left'], ['right', 'Right →']]],
  ['Yellow cross', 'Dot, corner shape, line, cross', [['cross', 'Yellow cross']]],
  ['Match the cross', 'Two matching neighbours at back and right', [['sune', 'Sune']]],
  ['Place corners', 'One good corner at front right. Repeat', [['place', '3 corners']]],
  ['Twist corners', 'Repeat until yellow is up, then turn only the top', [['twist', 'Twister']]],
];
