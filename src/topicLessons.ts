export type TopicLesson={title:string;hook:string;explanation:string[];comparison:{label:string;value:string}[];analogy:string;examFocus:string;check:string;options:string[];answer:number;why:string}
export const topicLessons:Record<string,TopicLesson>={
'Prokaryotic and eukaryotic cells':{
title:'Prokaryotic vs eukaryotic cells',
hook:'Before memorising organelles, understand the biggest divide in cell organisation: where the DNA is kept and how the inside of the cell is organised.',
explanation:[
'Every cell needs genetic information, a boundary and machinery to carry out life processes. The simplest cellular plan is prokaryotic. In a prokaryotic cell, DNA is concentrated in a region called the nucleoid, but it is not enclosed by a nuclear membrane. Bacteria are prokaryotes.',
'Eukaryotic cells organise many jobs into membrane-bound compartments called organelles. Their chromosomes are enclosed inside a nucleus. Animals, plants, fungi and protists are eukaryotes.',
'Do not confuse “no nucleus” with “no DNA”. Prokaryotes absolutely have DNA; it is simply not enclosed in a membrane-bound nucleus. Most bacteria have a circular main chromosome and may also contain small DNA molecules called plasmids.',
'Both cell types have a plasma membrane, cytoplasm, DNA and ribosomes. The presence of ribosomes in both explains why both can make proteins. Eukaryotic ribosomes in the cytoplasm are generally larger (80S) than bacterial cytoplasmic ribosomes (70S).'
],
comparison:[
{label:'Nucleus',value:'Prokaryote: no membrane-bound nucleus · Eukaryote: true nucleus'},
{label:'Organelles',value:'Prokaryote: no membrane-bound organelles · Eukaryote: membrane-bound organelles present'},
{label:'DNA',value:'Prokaryote: nucleoid, usually circular chromosome · Eukaryote: linear chromosomes inside nucleus'},
{label:'Ribosomes',value:'Prokaryote: 70S · Eukaryotic cytoplasm: 80S'},
{label:'Examples',value:'Prokaryote: bacteria · Eukaryote: plants, animals, fungi and protists'}
],
analogy:'Imagine a small workshop where every tool and instruction is in one open room: that is a useful first picture of a prokaryotic cell. A eukaryotic cell is more like a large factory with separate departments. The nucleus stores the instructions, mitochondria help supply energy, and other organelles perform specialised jobs. The analogy is only a memory aid; real cells are much more complex.',
examFocus:'CEE commonly tests the distinguishing features and examples. The safest comparison is: a membrane-bound nucleus and membrane-bound organelles are characteristic of eukaryotes. Remember that both cell types contain DNA, ribosomes, cytoplasm and a plasma membrane. A bacterial cell wall usually contains peptidoglycan; plant cell walls contain cellulose.',
check:'Which statement correctly describes a prokaryotic cell?',
options:['It has no DNA','Its DNA is not enclosed by a nuclear membrane','It has mitochondria but no nucleus','It has an 80S cytoplasmic ribosome as its typical ribosome'],
answer:1,
why:'Prokaryotes have DNA in a nucleoid region, not inside a membrane-bound nucleus. They still contain DNA and ribosomes.'
},
'Cell theory':{
title:'Cell theory: the three core principles',
hook:'Cell theory is the foundation of biology because it explains what living organisms are built from and how new cells appear.',
explanation:[
'The first principle says that all living organisms are composed of one or more cells. A bacterium is unicellular; a human is multicellular.',
'The second principle says that the cell is the basic structural and functional unit of life. “Structural” means organisms are built from cells; “functional” means essential life activities occur within cells.',
'The third principle says that all cells arise from pre-existing cells through cell division. This rejected the idea that cells routinely appear spontaneously from non-living material under ordinary conditions.',
'Cell theory developed through the work of several scientists. Schleiden concluded that plants are made of cells, Schwann extended the idea to animals, and Virchow later emphasised that new cells come from existing cells.'
],
comparison:[
{label:'Principle 1',value:'All living organisms consist of one or more cells'},
{label:'Principle 2',value:'The cell is the basic structural and functional unit of life'},
{label:'Principle 3',value:'New cells arise from pre-existing cells'}
],
analogy:'Think of a building: bricks are its basic structural units. But cells are more than bricks because they are living units that perform functions such as metabolism, transport and reproduction.',
examFocus:'Memorise the scientist association: Schleiden — plants; Schwann — animals; Virchow — cells arise from pre-existing cells. Robert Hooke coined the term “cell” after observing cork, while Leeuwenhoek observed living microscopic organisms.',
check:'Who is associated with the statement that cells arise from pre-existing cells?',
options:['Robert Hooke','Rudolf Virchow','Matthias Schleiden','Theodor Schwann'],
answer:1,
why:'Rudolf Virchow popularised “Omnis cellula e cellula” — every cell from a cell.'
}
}
