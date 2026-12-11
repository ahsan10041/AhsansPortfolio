const circle = (cx, cy, r) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;

const ellipse = (cx, cy, rx, ry) =>
  `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`;

// Silhouettes in local units, facing right, feet on the ground line.
// A part with `stroke` is drawn as a line of that width, otherwise it is filled.
export const SHAPES = {
  bovine: {
    parts: [
      {
        d: 'M26 50C26 40 40 35 60 37C80 39 97 35 110 29C118 25 127 28 132 35C140 40 148 42 154 46L167 61C169 65 165 69 159 67L149 61C143 67 137 73 128 77C110 83 62 83 41 77C31 73 26 63 26 50Z'
      },
      { d: 'M120 74L117 116M131 72L136 114M40 72C37 90 42 99 37 116M53 78L55 116', stroke: 6 },
      { d: 'M28 47C18 55 16 75 18 95', stroke: 2.6 },
      { d: ellipse(18, 98, 3.2, 6) },
      { d: 'M151 45C145 31 138 18 145 4M153 44C162 32 172 26 184 27', stroke: 3.6 }
    ],
    patches: [ellipse(72, 58, 15, 10), ellipse(104, 47, 9, 7), ellipse(48, 64, 7, 6)]
  },
  giraffe: {
    parts: [
      { d: 'M18 124C18 110 36 103 58 103C74 102 86 98 92 108C97 120 89 133 70 135C50 137 25 138 18 124Z' },
      { d: 'M76 106L103 28L116 31L97 116Z' },
      { d: 'M102 32C103 21 113 16 122 20L135 30C137 34 133 37 129 35L116 33Z' },
      { d: 'M109 21L106 8M115 20L116 7', stroke: 2.6 },
      { d: 'M29 132L25 206M40 134L42 206M81 130L78 206M90 128L95 206', stroke: 4.6 },
      { d: 'M19 119C12 128 11 142 13 154', stroke: 2.2 }
    ]
  },
  equid: {
    parts: [
      { d: 'M40 60C50 49 100 49 120 53C129 55 131 66 124 72C100 79 60 79 44 72C36 68 34 64 40 60Z' },
      { d: 'M115 56C123 44 132 34 141 30L157 38C161 41 159 47 152 45L143 44C137 52 131 62 124 68Z' },
      { d: 'M140 31L139 22M144 32L147 23', stroke: 2.4 },
      { d: 'M121 69L148 80L160 77M115 72L140 88L152 88M47 69L20 80L8 77M53 72L28 89L16 89', stroke: 5 },
      { d: 'M41 59C30 54 19 56 6 50', stroke: 4 }
    ]
  },
  rider: {
    parts: [
      { d: circle(92, 12, 6.5) },
      { d: 'M86 22L99 22L95 50L87 50Z' },
      { d: 'M97 27L114 40M88 27L76 38', stroke: 3.4 },
      { d: 'M89 49L81 63L86 70', stroke: 4 }
    ]
  },
  camelid: {
    parts: [
      {
        d: 'M30 72C31 58 47 54 57 46C67 31 90 30 99 45C105 54 115 58 118 65C121 77 111 85 91 87C71 89 41 89 33 83C28 79 28 76 30 72Z'
      },
      {
        d: 'M110 62C122 70 132 60 135 40L139 30C143 24 151 23 156 27L161 32C163 36 159 38 155 37L147 37C146 52 140 70 120 76Z'
      },
      {
        d: 'M41 85L40 116L43 154M52 87L55 117L52 154M101 84L104 116L101 154M111 82L116 115L119 154',
        stroke: 3.6
      },
      { d: 'M31 70C25 76 24 86 26 94', stroke: 2.2 }
    ]
  },
  archer: {
    parts: [
      { d: circle(30, 11, 6.5) },
      { d: 'M27 3L22 -6M33 3L37 -6', stroke: 2 },
      { d: 'M15 22L45 22L34 60L26 60Z' },
      { d: 'M24 58L36 58L43 76L17 76Z' },
      { d: 'M24 74L16 124M36 74L47 124', stroke: 4.4 },
      { d: 'M14 128L22 124M45 124L53 127', stroke: 3 },
      { d: 'M17 24L6 50M43 24L55 6', stroke: 3.4 }
    ]
  },
  bow: {
    parts: [
      { d: 'M4 14C-14 40 -14 66 6 92', stroke: 3.2 },
      { d: 'M4 14L6 92', stroke: 1.1 }
    ]
  },
  warrior: {
    parts: [
      { d: circle(30, 11, 6.5) },
      { d: 'M15 22L45 22L34 60L26 60Z' },
      { d: 'M24 58L36 58L43 76L17 76Z' },
      { d: 'M24 74L14 124M36 74L44 124', stroke: 4.4 },
      { d: 'M12 128L20 124M43 124L51 127', stroke: 3 },
      { d: 'M17 24L8 46M43 24L50 40', stroke: 3.4 }
    ]
  },
  shield: {
    parts: [{ d: ellipse(0, 0, 12, 21) }]
  },
  spear: {
    parts: [{ d: 'M0 0L-24 150', stroke: 2.4 }, { d: 'M0 0L5 -16L-3 -12Z' }]
  },
  ovicaprid: {
    parts: [
      { d: 'M12 26C14 18 40 16 56 20C62 22 64 30 60 34C48 38 24 38 16 34C12 32 10 30 12 26Z' },
      { d: 'M54 22L62 10C64 6 70 6 72 10L77 16C77 19 75 20 72 19L65 18L60 29Z' },
      { d: 'M64 8C60 0 52 -2 45 2', stroke: 2.6 },
      { d: 'M18 34L16 58M25 35L26 58M51 35L50 58M57 33L60 57', stroke: 2.6 },
      { d: 'M12 24L6 15', stroke: 2.4 }
    ]
  }
};

export const SIGNAL = '#4be3f0';

export const PIGMENTS = {
  ochre: '#b4532f',
  haematite: '#8a3320',
  kaolin: '#e6dac6'
};

// `det` is the class-agnostic detector score, `cls` the classifier score.
const f = (id, shape, x, y, s, label, det, cls, extra = {}) => ({
  id,
  shape,
  x,
  y,
  s,
  label,
  det,
  cls,
  pigment: 'ochre',
  flip: false,
  ...extra
});

export const LAYOUTS = {
  landscape: {
    width: 1600,
    height: 1000,
    align: 'xMidYMid slice',
    figures: [
      f('archer', 'archer', 190, 190, 1.55, 'anthropomorph', 0.93, 0.96),
      f('bow', 'bow', 187, 185, 1.55, 'bow', 0.71, 0.84),
      f('warrior', 'warrior', 320, 206, 1.5, 'anthropomorph', 0.91, 0.95),
      f('shield', 'shield', 402, 272, 1.5, 'shield', 0.86, 0.9, { pigment: 'kaolin' }),
      f('horse', 'equid', 560, 230, 1.5, 'equid', 0.94, 0.89, { pigment: 'haematite' }),
      f('rider', 'rider', 560, 230, 1.5, 'anthropomorph', 0.82, 0.88, { pigment: 'haematite' }),
      f('goat-a', 'ovicaprid', 930, 296, 1.2, 'ovicaprid', 0.88, 0.81),
      f('camel', 'camelid', 1070, 168, 1.15, 'camelid', 0.84, 0.87, { pigment: 'kaolin' }),
      f('giraffe', 'giraffe', 1270, 370, 1.5, 'giraffe', 0.97, 0.98),
      f('cow-a', 'bovine', 214, 552, 1.35, 'bovine', 0.95, 0.93, { patches: true }),
      f('cow-c', 'bovine', 600, 532, 1.2, 'bovine', 0.9, 0.91),
      f('cow-b', 'bovine', 404, 650, 1.4, 'bovine', 0.96, 0.94, { patches: true }),
      f('goat-b', 'ovicaprid', 1000, 690, 1.1, 'ovicaprid', 0.79, 0.77, { flip: true }),
      f('hunter', 'warrior', 1100, 606, 1.4, 'anthropomorph', 0.89, 0.92),
      f('spear', 'spear', 1186, 560, 1.4, 'spear', 0.66, 0.79)
    ]
  },
  portrait: {
    width: 600,
    height: 750,
    align: 'xMidYMid slice',
    figures: [
      f('archer', 'archer', 64, 66, 1.0, 'anthropomorph', 0.93, 0.96),
      f('bow', 'bow', 62, 62, 1.0, 'bow', 0.71, 0.84),
      f('warrior', 'warrior', 140, 80, 0.95, 'anthropomorph', 0.91, 0.95),
      f('shield', 'shield', 195, 124, 0.95, 'shield', 0.86, 0.9, { pigment: 'kaolin' }),
      f('horse', 'equid', 236, 96, 0.95, 'equid', 0.94, 0.89, { pigment: 'haematite' }),
      f('rider', 'rider', 236, 96, 0.95, 'anthropomorph', 0.82, 0.88, { pigment: 'haematite' }),
      f('giraffe', 'giraffe', 420, 58, 0.95, 'giraffe', 0.97, 0.98),
      f('cow-a', 'bovine', 52, 292, 1.0, 'bovine', 0.95, 0.93, { patches: true }),
      f('cow-b', 'bovine', 214, 336, 1.0, 'bovine', 0.96, 0.94, { patches: true }),
      f('camel', 'camelid', 404, 318, 0.85, 'camelid', 0.84, 0.87, { pigment: 'kaolin' }),
      f('goat-a', 'ovicaprid', 74, 520, 1.0, 'ovicaprid', 0.88, 0.81),
      f('hunter', 'warrior', 300, 500, 1.1, 'anthropomorph', 0.89, 0.92),
      f('spear', 'spear', 372, 466, 1.1, 'spear', 0.66, 0.79),
      f('goat-b', 'ovicaprid', 530, 586, 0.9, 'ovicaprid', 0.79, 0.77, { flip: true })
    ]
  }
};
