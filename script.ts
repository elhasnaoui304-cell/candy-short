// One entry per beat. t = start second, d = duration. cam = [x,y,z] start -> end (gliding camera).
export type Beat = {
  t: number; d: number; line: string; ar: string; prop: 'town' | 'magnetron' | 'pocket' | 'popcorn' | 'egg' | 'oven' | 'sandwich';
  cam: [[number, number, number], [number, number, number]]; sky: string; sfx?: string;
};
export const FPS = 30;
export const BEATS: Beat[] = [
  {t: 0,  d: 6, line: 'In 1945, a radar engineer walked past a machine, and his candy bar turned to goo.', ar: 'في عام ١٩٤٥، مرّ مهندس رادار بجانب جهاز غريب، فتحوّلت قطعة الشوكولاتة في جيبه إلى سائل!', prop: 'town', cam: [[0, 3, 14], [0, 2, 8]], sky: '#ff9a3c'},
  {t: 6,  d: 8, line: 'Percy Spencer built radar for the war. Magnetrons were his whole life.', ar: 'اسمه بيرسي سبنسر، وكان يصنع أجهزة الرادار للحرب، وأهمّها أنبوب يُسمّى المغنطرون.', prop: 'magnetron', cam: [[-4, 2, 9], [0, 2, 7]], sky: '#ff7a59'},
  {t: 14, d: 8, line: 'One day he stood by one, and something felt warm in his pocket.', ar: 'وفي يوم وقف قريبًا من المغنطرون، وشعر بشيء دافئ في جيبه.', prop: 'pocket', cam: [[0, 2, 8], [0, 1.6, 5]], sky: '#ffb347', sfx: 'hum'},
  {t: 22, d: 8, line: 'A chocolate bar. Completely melted. But HE was not warm.', ar: 'أخرج قطعة الشوكولاتة... ذائبة تمامًا! لكن جسمه هو لم يكن ساخنًا.', prop: 'pocket', cam: [[0, 1.6, 5], [1, 1.2, 4]], sky: '#2ec4b6', sfx: 'splat'},
  {t: 30, d: 10, line: 'So he tried popcorn. Pop, pop, pop, everywhere.', ar: 'فجرّب الفشار، وإذا بالحبوب تفرقع في كل مكان: طق، طق، طق!', prop: 'popcorn', cam: [[3, 3, 9], [-2, 2, 7]], sky: '#3ac7d8', sfx: 'pop'},
  {t: 40, d: 8, line: 'Then an egg. It exploded in a coworker\u2019s face.', ar: 'ثم جرّب بيضة، فانفجرت في وجه زميله!', prop: 'egg', cam: [[0, 2, 7], [0, 2, 4.5]], sky: '#ff6f91', sfx: 'boom'},
  {t: 48, d: 8, line: 'Radio waves cook food from the inside. The first microwave was taller than a person.', ar: 'اكتشف أن أمواج الراديو تطبخ الطعام من الداخل. وكان أول فرن ميكروويف أطول من الإنسان.', prop: 'oven', cam: [[-6, 2, 12], [0, 3, 10]], sky: '#ffa62b'},
  {t: 56, d: 7, line: 'All because he wanted a snack.', ar: 'وكل هذا... لأنه كان يريد وجبة خفيفة!', prop: 'sandwich', cam: [[0, 2, 7], [0, 2, 5]], sky: '#2ec4b6', sfx: 'ding'},
];
export const TOTAL_SECONDS = 63;
