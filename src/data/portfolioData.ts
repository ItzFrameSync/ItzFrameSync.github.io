export type PageId =
  | 'home'
  | 'about'
  | 'projects'
  | 'vlsi'
  | 'digital'
  | 'dsp'
  | 'resources'
  | 'arcade'
  | 'contact';

export type CharacterId = 'rabbit-01' | 'snake-02' | 'fox-03' | 'cat-04' | 'bot-05';

export type AnimState =
  | 'idle'
  | 'working'
  | 'thinking'
  | 'moving'
  | 'celebrating'
  | 'interacting';

export const ANIM_STATES: { id: AnimState; label: string }[] = [
  { id: 'idle', label: 'Idle' },
  { id: 'working', label: 'Working' },
  { id: 'thinking', label: 'Thinking' },
  { id: 'moving', label: 'Moving' },
  { id: 'celebrating', label: 'Celebrate' },
  { id: 'interacting', label: 'Wave' },
];

export interface CharacterInfo {
  id: CharacterId;
  name: string;
  role: string;
  domain: string;
  accent: string;
  defaultState: AnimState;
  bio: string;
  behaviors: string[];
}

export const CHARACTERS: CharacterInfo[] = [
  {
    id: 'rabbit-01',
    name: 'RABBIT-01',
    role: 'Chip Designer',
    domain: 'VLSI · RTL · ASIC',
    accent: '#00e5ff',
    defaultState: 'working',
    bio: 'Lead lab companion obsessed with clean Verilog, silicon wafers, floorplanning, and watching RTL synthesize into real gates.',
    behaviors: ['Typing Verilog', 'Inspecting silicon wafers', 'Designing logic gates', 'Celebrating synthesis'],
  },
  {
    id: 'snake-02',
    name: 'SNAKE-02',
    role: 'Digital Logic Explorer',
    domain: 'Digital Logic · Code',
    accent: '#9b5cff',
    defaultState: 'moving',
    bio: 'A segmented PCB explorer weaving through circuit mazes, collecting logic gates, and powering the playable Circuit Runner game.',
    behaviors: ['Navigating PCB mazes', 'Collecting logic gates', 'Growing per component', 'Turning at intersections'],
  },
  {
    id: 'fox-03',
    name: 'FOX-03',
    role: 'RTL Programmer',
    domain: 'Verilog · SystemVerilog',
    accent: '#3b82f6',
    defaultState: 'working',
    bio: 'Debug specialist checking simulation waveforms, catching corner-case glitches, and hunting syntax bugs before synthesis.',
    behaviors: ['Writing RTL modules', 'Reading waveforms', 'Spotting bugs', 'Passing verification'],
  },
  {
    id: 'cat-04',
    name: 'CAT-04',
    role: 'Signal Engineer',
    domain: 'Electronics · DSP',
    accent: '#22e58b',
    defaultState: 'working',
    bio: 'Lives by the oscilloscope visor — analyzing sine waves, companding curves, quantization noise, and FFT magnitude peaks.',
    behaviors: ['Probing circuits', 'Analyzing sine waves', 'Inspecting FFT plots', 'Measuring SQNR'],
  },
  {
    id: 'bot-05',
    name: 'BOT-05',
    role: 'SoC Architect',
    domain: 'CPU · Buses · SoC',
    accent: '#e040fb',
    defaultState: 'idle',
    bio: 'Thinks in block diagrams — connecting ALUs, register files, memory buses, and peripherals into cohesive architectures.',
    behaviors: ['Connecting CPU blocks', 'Moving bus packets', 'Exploring RAM & ALU', 'Planning SoC integration'],
  },
];

export interface RepoProject {
  id: string;
  name: string;
  title: string;
  category: 'RTL / FPGA' | 'DSP / Comms' | 'Internship' | 'Embedded / IoT' | 'Mech CAD';
  accent: string;
  cardImage: string;
  repoUrl: string;
  pushedAt: string;
  stars: number;
  summary: string;
  highlights: string[];
  technologies: string[];
  keyFiles: { label: string; url: string }[];
  note?: string;
}

export const PROJECTS: RepoProject[] = [
  {
    id: 'verilog-vivado',
    name: 'project-on-verilog-vivado-',
    title: 'Digital Systems & FPGA Modules (Verilog)',
    category: 'RTL / FPGA',
    accent: '#00e5ff',
    cardImage: './media/projects/verilog-vivado.svg',
    repoUrl: 'https://github.com/ItzFrameSync/project-on-verilog-vivado-',
    pushedAt: '2026-12-30',
    stars: 1,
    summary:
      'Flagship hardware description repo featuring a modular Verilog-2001 4×4 matrix keypad controller targeting 50 MHz FPGA boards (Basys 3 notes), alongside FSMs, an arbiter, ALU designs, dual-port RAM, and custom UDPs.',
    highlights: [
      '4×4 Keypad Controller: 8-state one-hot Moore FSM with parallel nibble illegal-state recovery (all 248 invalid states)',
      '2-FF async row synchronizer, ASYNC_REG reset bridge, synchronous tick_gen clock enables, and FWFT power-of-two key_fifo',
      'Multiplexed 4-digit hex 7-segment display driver (seg7_driver.v) integrated in keypad_top.v',
      '8-floor Elevator FSM (Elevator.v) and parameterized N-requestor Round-Robin Arbiter (round_robin_arbiter.v)',
      'Parameterized 32-bit ALU (alu_1.v with Carry, Zero, Negative, Overflow) & dual-port RAM (ram.v with $readmemh)',
    ],
    technologies: ['Verilog-2001', 'Xilinx Vivado', 'FPGA (Basys 3)', 'Moore FSM', 'FIFO'],
    keyFiles: [
      { label: 'keypad_controller.v', url: 'https://github.com/ItzFrameSync/project-on-verilog-vivado-/blob/main/verilog_code/keypad_controller/keypad_controller.v' },
      { label: 'keypad_top.v', url: 'https://github.com/ItzFrameSync/project-on-verilog-vivado-/blob/main/verilog_code/keypad_controller/keypad_top.v' },
      { label: 'round_robin_arbiter.v', url: 'https://github.com/ItzFrameSync/project-on-verilog-vivado-/blob/main/verilog_code/round_robin_arbiter.v' },
      { label: 'Elevator.v', url: 'https://github.com/ItzFrameSync/project-on-verilog-vivado-/blob/main/verilog_code/Elevator.v' },
      { label: 'alu_1.v', url: 'https://github.com/ItzFrameSync/project-on-verilog-vivado-/blob/main/verilog_code/alu_1.v' },
    ],
    note: 'Planned next additions: self-checking testbenches, Vivado waveform screenshots, and XDC pin constraints.',
  },
  {
    id: 'matlab-dsp',
    name: 'project-on-matlab',
    title: 'DSP, Audio Codecs & Communication Labs',
    category: 'DSP / Comms',
    accent: '#9b5cff',
    cardImage: './media/projects/matlab-dsp.svg',
    repoUrl: 'https://github.com/ItzFrameSync/project-on-matlab',
    pushedAt: '2026-12-22',
    stars: 1,
    summary:
      'Comprehensive 51-file MATLAB collection combining an interactive PCM/DPCM/Delta Modulation GUI suite, toolbox-free A-law & μ-law telephony companding with WAV samples, and 20+ signals & digital communications lab scripts.',
    highlights: [
      'PCM, DPCM & Delta Modulation encoder/decoder with interactive main_GUI.m and SQNR comparison metrics',
      'Toolbox-free MATLAB R2018b+ A-law (A = 87.6) & μ-law (μ = 255) 8-bit companding with generated WAV outputs',
      'Digital comms labs: ASK/OOK (153.392 kHz DSO carrier), FSK, BPSK eye diagram, and PCM Laser-Link Jukebox script',
      'Signals & systems labs: DTFS, Fourier series, convolution, correlation, Laplace, and Z-transform scripts',
    ],
    technologies: ['MATLAB', 'DSP', 'PCM / DPCM / DM', 'A-law / μ-law', 'FFT / SQNR'],
    keyFiles: [
      { label: 'main_GUI.m', url: 'https://github.com/ItzFrameSync/project-on-matlab/blob/main/PCM%2C%20DPCM%20%26%20Delta%20Modulation%20Audio%20Encoder-Decoder%20with%20SQNR%20Comparison/main_GUI.m' },
      { label: 'companding_main.m', url: 'https://github.com/ItzFrameSync/project-on-matlab/blob/main/companding/companding_main.m' },
      { label: 'project_dc.m', url: 'https://github.com/ItzFrameSync/project-on-matlab/blob/main/matlabC/project_dc.m' },
      { label: 'p3.m (ASK/OOK)', url: 'https://github.com/ItzFrameSync/project-on-matlab/blob/main/matlabC/p3.m' },
    ],
  },
  {
    id: 'internship-vtol',
    name: 'internship',
    title: 'India Space Academy — VTOL Control Study',
    category: 'Internship',
    accent: '#22e58b',
    cardImage: './media/projects/internship-vtol.svg',
    repoUrl: 'https://github.com/ItzFrameSync/internship',
    pushedAt: '2026-04-03',
    stars: 1,
    summary:
      'Six-week Winter Training internship (Jan 6 – Feb 25, 2026) as an Advanced Drone Technology Intern at India Space Academy, accompanied by a 19-page engineering case study on Tiltwing VTOL control systems.',
    highlights: [
      'Analyzes Pixhawk 4 hardware (STM32F765, 216 MHz) running open-source PX4 Autopilot RTOS & state machine',
      'Details IMU (1 kHz), GPS, magnetometer, and pitot airspeed sensor roles and sensor fusion challenges',
      'Documents hover multirotor loops, 10–15 m/s transition blending matrix, cruise surfaces, and fail-safe abort logic',
    ],
    technologies: ['PX4 Autopilot', 'Pixhawk 4', 'STM32F765', 'Control Systems', 'VTOL'],
    keyFiles: [
      { label: 'India Space Academy.pdf', url: 'https://github.com/ItzFrameSync/internship/blob/main/India%20Space%20Academy.pdf' },
      { label: 'vtol_case_study (1).docx', url: 'https://github.com/ItzFrameSync/internship/blob/main/vtol_case_study%20(1).docx' },
    ],
    note: 'Personal enrollment ID from the certificate is intentionally omitted from this public web UI.',
  },
  {
    id: 'esp32-relay',
    name: 'analog-project',
    title: 'ESP32 8-Channel Relay Home Automation',
    category: 'Embedded / IoT',
    accent: '#3b82f6',
    cardImage: './media/projects/esp32-relay.svg',
    repoUrl: 'https://github.com/ItzFrameSync/analog-project',
    pushedAt: '2026-04-03',
    stars: 0,
    summary:
      'Team embedded/IoT control project pairing a DOIT ESP32 DevKit V1 (ESP32-WROOM-32) with an 8-channel 5V active-LOW relay board, featuring dual Wi-Fi HTTP web server and Bluetooth Classic Serial command control.',
    highlights: [
      '14-slide technical presentation documenting pinouts, JD-VCC isolation, breadboard build, and UI testing',
      'Web server routes (/, /set, /toggle, /status) with JSON API and 3-second polling dashboard',
      'Bluetooth Serial parser supporting ONx, OFFx, TOGx, ALLON, ALLOFF, and STATUS commands',
    ],
    technologies: ['ESP32', 'Arduino IDE', '8-Channel Relay', 'HTTP', 'Bluetooth Classic'],
    keyFiles: [
      { label: '8relaymodule.odp', url: 'https://github.com/ItzFrameSync/analog-project/blob/main/8relaymodule.odp' },
    ],
    note: 'Group project repository. Recommendation: upload sanitized .ino source code with placeholder Wi-Fi credentials.',
  },
  {
    id: 'solidworks-cad',
    name: 'solidwork_project',
    title: 'SolidWorks Spider Plate (Parametric CAD)',
    category: 'Mech CAD',
    accent: '#e040fb',
    cardImage: './media/projects/solidworks-cad.svg',
    repoUrl: 'https://github.com/ItzFrameSync/solidwork_project',
    pushedAt: '2026-04-03',
    stars: 0,
    summary:
      'Lightweight, symmetric Spider Plate mechanical CAD practice part created in SolidWorks for learning revolved bases, extruded cutouts, circular patterns, and CNC/3D-printing manufacturability.',
    highlights: [
      'Central hub with shaft bore and symmetric radial arms designed for balanced strength-to-weight ratio',
      'Fully defined sketches with circular patterns, fillets, and chamfers',
      'Suitable for Aluminum 6061 / Mild Steel CNC machining or 3D printing prototypes',
    ],
    technologies: ['SolidWorks', 'Parametric CAD', 'Circular Pattern', 'DFM'],
    keyFiles: [
      { label: 'README.md', url: 'https://github.com/ItzFrameSync/solidwork_project/blob/main/README.md' },
      { label: 'spider plate.SLDPRT', url: 'https://github.com/ItzFrameSync/solidwork_project/blob/main/spider%20plate.SLDPRT' },
    ],
  },
];

export const ENGINEERING_AREAS = [
  { name: 'RTL Design', status: 'ACTIVE', color: '#00e5ff', detail: 'Synthesizable Verilog-2001 FSMs, ALU, RAM, Arbiter' },
  { name: 'FPGA Development', status: 'ACTIVE', color: '#22e58b', detail: 'Xilinx Vivado workflows, Basys 3 targets' },
  { name: 'DSP & Signal Processing', status: 'ACTIVE', color: '#00e5ff', detail: 'MATLAB PCM/DPCM/DM, companding, FFT labs' },
  { name: 'VLSI / ASIC Flow', status: 'LEARNING', color: '#9b5cff', detail: 'Yosys, OpenLane, OpenROAD, SkyWater 130nm' },
  { name: 'SystemVerilog', status: 'LEARNING', color: '#3b82f6', detail: 'Structured RTL constructs, assertions & verification' },
  { name: 'PCB Design', status: 'EXPLORING', color: '#e040fb', detail: 'Altium Designer & KiCad schematic/layout basics' },
  { name: 'UVM Verification', status: 'EXPLORING', color: '#9b5cff', detail: 'Testbenches, transactions, scoreboards & coverage' },
  { name: 'CPU & SoC Architecture', status: 'PLANNING', color: '#fbbf24', detail: 'Datapath, control unit, buses & memory map' },
];

export const ROADMAP_STAGES = [
  { num: '01', title: 'Digital Logic Design', status: 'Hands-on' as const, desc: 'Combinational & sequential circuits, K-maps, adders, flip-flops, and state machines.' },
  { num: '02', title: 'Verilog', status: 'Hands-on' as const, desc: 'Built modular Verilog-2001 controllers, ALUs, dual-port RAM, and round-robin arbitration.' },
  { num: '03', title: 'SystemVerilog', status: 'Learning' as const, desc: 'Transitioning to always_ff/always_comb, interfaces, packages, and constrained verification.' },
  { num: '04', title: 'RTL Verification', status: 'Learning' as const, desc: 'Writing self-checking testbenches, assertions, and exploring Verilator / cocotb workflows.' },
  { num: '05', title: 'ASIC Design Flow', status: 'Learning' as const, desc: 'Understanding RTL → synthesis → floorplan → placement → CTS → routing → GDSII.' },
  { num: '06', title: 'FPGA Development', status: 'Learning' as const, desc: 'Synthesis, timing constraints (XDC), clock enables, debouncing, and board bring-up.' },
  { num: '07', title: 'Computer Architecture', status: 'Planned' as const, desc: 'Single-cycle and pipelined datapaths, hazards, caches, and RISC-V ISA concepts.' },
  { num: '08', title: 'SoC Design', status: 'Planned' as const, desc: 'Bus fabrics, memory-mapped peripherals, UART/SPI integration, and boot flows.' },
  { num: '09', title: 'UVM', status: 'Planned' as const, desc: 'Standardized class-based verification environments, drivers, monitors, and scoreboards.' },
  { num: '10', title: 'Advanced VLSI', status: 'Planned' as const, desc: 'Static timing analysis (STA), low-power techniques, DFT basics, and physical sign-off.' },
];

export interface ResourceItem {
  title: string;
  category: 'Digital Design' | 'VLSI & ASIC' | 'Verification' | 'Electronics & PCB' | 'Programming & DSP';
  url: string;
  description: string;
}

export const RESOURCES: ResourceItem[] = [
  { title: 'Nandland', category: 'Digital Design', url: 'https://nandland.com/', description: 'Clear, beginner-friendly tutorials on Verilog, VHDL, and FPGA hardware concepts.' },
  { title: 'HDLBits', category: 'Digital Design', url: 'https://hdlbits.01xz.net/wiki/Main_Page', description: 'Interactive browser-based Verilog practice problem sets with automatic testbenches.' },
  { title: 'EDA Playground', category: 'Digital Design', url: 'https://www.edaplayground.com/', description: 'Online sandbox to simulate Verilog, SystemVerilog, and UVM right in the browser.' },
  { title: 'ZipCPU', category: 'Digital Design', url: 'https://zipcpu.com/', description: 'Deep practical articles on FPGA engineering, formal verification, and bus protocols.' },
  { title: 'ChipVerify', category: 'Digital Design', url: 'https://www.chipverify.com/', description: 'Structured reference guides for Verilog, SystemVerilog, and UVM syntax.' },
  { title: 'Yosys Open SYnthesis Suite', category: 'VLSI & ASIC', url: 'https://github.com/YosysHQ/yosys', description: 'Open-source RTL synthesis framework transforming Verilog into gate-level netlists.' },
  { title: 'OpenLane', category: 'VLSI & ASIC', url: 'https://github.com/The-OpenROAD-Project/OpenLane', description: 'Automated RTL-to-GDSII flow integrating Yosys, OpenROAD, Magic, and Netgen.' },
  { title: 'OpenROAD', category: 'VLSI & ASIC', url: 'https://github.com/The-OpenROAD-Project/OpenROAD', description: 'Open-source autonomous RTL-to-GDSII physical design toolchain.' },
  { title: 'SkyWater 130nm PDK', category: 'VLSI & ASIC', url: 'https://github.com/google/skywater-pdk', description: 'Open-source 130nm CMOS Process Design Kit for student chip tapeout learning.' },
  { title: 'Verilator', category: 'Verification', url: 'https://github.com/verilator/verilator', description: 'Fast open-source Verilog/SystemVerilog simulator compiling HDL to C++.' },
  { title: 'cocotb', category: 'Verification', url: 'https://github.com/cocotb/cocotb', description: 'Coroutine-based cosimulation testbench framework for writing RTL tests in Python.' },
  { title: 'Accellera Systems Initiative', category: 'Verification', url: 'https://www.accellera.org/', description: 'Industry standards body behind SystemVerilog, UVM, and SystemC.' },
  { title: 'RISC-V International', category: 'Verification', url: 'https://riscv.org/', description: 'Open standard instruction set architecture specs ideal for learning CPU design.' },
  { title: 'KiCad EDA', category: 'Electronics & PCB', url: 'https://www.kicad.org/', description: 'Free, open-source schematic capture and multi-layer PCB layout suite.' },
  { title: 'Altium Designer', category: 'Electronics & PCB', url: 'https://www.altium.com/', description: 'Industry-standard PCB design platform with rich learning documentation.' },
  { title: 'All About Circuits', category: 'Electronics & PCB', url: 'https://www.allaboutcircuits.com/', description: 'Foundational electronics textbook articles, calculators, and analog/digital guides.' },
  { title: 'Python 3 Documentation', category: 'Programming & DSP', url: 'https://docs.python.org/3/', description: 'Official Python reference for automation, DSP scripting, and cocotb testbenches.' },
  { title: 'MATLAB Documentation', category: 'Programming & DSP', url: 'https://www.mathworks.com/help/matlab/', description: 'Official reference for signal processing, plotting, FFT, and algorithm prototyping.' },
];

export const VLSI_FLOW_STAGES = [
  { id: 'rtl', step: '01', name: 'RTL Design', tool: 'Verilog / SystemVerilog', summary: 'Describe synchronous hardware behavior using registers, combinational logic, and FSMs.', input: '.v / .sv source files', output: 'Synthesizable RTL' },
  { id: 'sim', step: '02', name: 'Lint & Simulation', tool: 'Vivado / Verilator / cocotb', summary: 'Verify functional correctness across reset, corner cases, and timing edge conditions.', input: 'RTL + testbench', output: 'Pass/Fail logs & VCD waveforms' },
  { id: 'synth', step: '03', name: 'Logic Synthesis', tool: 'Yosys / Vivado Synth', summary: 'Map behavioral RTL into Boolean logic equations and target standard-cell gates.', input: 'RTL + Liberty (.lib)', output: 'Gate-level netlist (.v)' },
  { id: 'floorplan', step: '04', name: 'Floorplanning & PDN', tool: 'OpenROAD / OpenLane', summary: 'Define die/core area, pin placement, macro locations, and power distribution grid.', input: 'Netlist + LEF + SDC', output: 'Floorplanned DEF' },
  { id: 'pnr', step: '05', name: 'Placement & Routing', tool: 'OpenROAD', summary: 'Place standard cells, balance congestion, run clock tree synthesis (CTS), and route metal layers.', input: 'Floorplan + timing constraints', output: 'Routed DEF + parasitics' },
  { id: 'signoff', step: '06', name: 'STA, DRC, LVS & GDSII', tool: 'OpenSTA / Magic / KLayout', summary: 'Check setup/hold timing, physical design rules, schematic equivalence, and export tapeout layout.', input: 'Routed layout', output: 'Final GDSII mask file' },
];

export const CONTACT_INFO = {
  name: 'Prince Jha',
  handle: 'ItzFrameSync',
  location: 'Delhi, India',
  role: '3rd-Year ECE Student | Aspiring VLSI Engineer',
  github: 'https://github.com/ItzFrameSync',
  instagram: 'https://www.instagram.com/itz_frame.sync/',
  email: 'princejha299@gmail.com',
  linkedinPlaceholder: 'Add your verified LinkedIn URL here',
  resumePlaceholder: 'Add your verified Resume / CV link here',
};
