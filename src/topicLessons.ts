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
,'Origin of life: Oparin–Haldane theory':{
title:'How could life have begun? — Oparin–Haldane theory',
hook:'We are not asking how the first organism evolved from another organism. We are asking how non-living chemistry on early Earth could have produced the first simple living systems.',
explanation:[
'Oparin and Haldane independently proposed that early Earth had a very different atmosphere from today. They suggested it was strongly reducing or lacked free oxygen, and contained simple gases and water vapour. The exact composition of the early atmosphere is still debated.',
'Energy from lightning, ultraviolet radiation and volcanic activity could drive reactions among simple molecules. Over long periods, these reactions may have produced small organic molecules such as amino acids and other building blocks.',
'The proposed sequence is chemical evolution: simple inorganic substances → simple organic molecules → larger organic molecules and aggregates → protocell-like structures → the earliest cells. A protocell is a model of a cell-like compartment, not a fully modern cell.',
'Oparin used the idea of coacervates: droplets of organic molecules that can form in water and show some cell-like properties. They are not living cells, because they do not independently reproduce and maintain all life processes.',
'The theory is a scientific hypothesis about chemical evolution. It does not claim that a modern animal or plant appeared suddenly, and it does not explain every detail of the origin of life.'
],
comparison:[{label:'Oparin',value:'Russian biochemist; proposed chemical evolution and coacervate models'},{label:'Haldane',value:'British scientist; independently proposed a “hot dilute soup” of organic molecules'},{label:'Key term',value:'Abiogenesis in this historical context means origin of life from non-living chemistry; distinguish it from spontaneous generation'},{label:'Sequence',value:'Simple molecules → organic building blocks → polymers/aggregates → protocells → early cells'}],
analogy:'Imagine making a complicated recipe: first you need ingredients, then combine them into larger mixtures, and eventually organise them into a system. The analogy helps you remember the stages, but the real chemical pathways are much more complex.',
examFocus:'Remember the names Oparin and Haldane, the idea of a reducing early atmosphere, energy sources, organic “primordial soup”, and gradual chemical evolution. Do not write that coacervates were definitely the first living cells.',
check:'Which sequence best represents the Oparin–Haldane proposal?',
options:['Modern cells → atoms → organic molecules','Simple molecules → organic molecules → protocell-like systems → early cells','Plants → animals → bacteria','DNA → modern organisms without intermediate chemistry'],
answer:1,
why:'The proposal describes a gradual progression from simple chemistry to organic molecules, organised aggregates and eventually early cellular life.'
},
'Miller–Urey experiment':{
title:'Miller–Urey experiment (1953)',
hook:'Oparin and Haldane proposed a chemical pathway. Miller and Urey tested whether some organic building blocks could form under simulated early-Earth conditions.',
explanation:[
'In 1953, Stanley Miller, working with Harold Urey, assembled a closed glass apparatus to model a proposed early-Earth environment. Water was heated to produce vapour, which circulated with gases intended to represent the atmosphere.',
'Electric sparks were passed through the gas mixture to simulate energy from lightning. A condenser cooled the vapour, and the liquid collected in a trap so products could accumulate and be analysed.',
'After the apparatus ran, the collected liquid contained several organic compounds, including amino acids. This showed that organic building blocks could form abiotically under the particular conditions used.',
'The experiment did not create life, cells, proteins or a complete self-replicating system. It supported the possibility of prebiotic chemical synthesis, not the entire origin-of-life story.',
'Modern research recognises that early atmospheric composition may not have matched the exact gas mixture used in the original experiment. The result remains historically important, while current origin-of-life research tests many different environments and pathways.'
],
comparison:[{label:'Scientists',value:'Stanley Miller and Harold Urey'},{label:'Year',value:'1953'},{label:'Energy source',value:'Electrical discharge (simulated lightning)'},{label:'Important product',value:'Amino acids and other organic compounds'},{label:'Conclusion',value:'Some organic molecules can form from simpler substances under simulated prebiotic conditions'}],
analogy:'Think of the apparatus as a miniature experimental Earth: boiling flask = water source, spark chamber = energetic atmosphere, condenser = cooling/rain, trap = collection of products.',
examFocus:'Learn the year 1953, both scientists, electrical sparks, and amino acids. A common trap: the experiment did not produce living organisms. Know the function of the condenser and collection trap.',
check:'What did the Miller–Urey experiment demonstrate?',
options:['The formation of complete living cells','The evolution of humans from apes','The abiotic formation of some organic molecules','That oxygen was abundant in the early atmosphere'],
answer:2,
why:'The experiment produced organic compounds, including amino acids, under simulated conditions. It did not create life.'
},
'Evidence of evolution: morphological, anatomical, paleontological, embryological and biochemical':{
title:'Evidence for evolution — five major lines',
hook:'Evolution is supported by several independent kinds of evidence. Each gives us a different window into how organisms are related and how populations have changed.',
explanation:[
'Morphological evidence compares observable form and structure. Similar overall body plans can suggest common ancestry, although similar appearances can also evolve independently when organisms face similar environmental pressures.',
'Comparative anatomy examines internal structures. Homologous organs share an underlying structural plan because of common ancestry, even if they perform different functions: the forelimbs of humans, whales, bats and horses are a classic example. Analogous organs perform similar functions but have different evolutionary origins, such as bird wings and insect wings.',
'Vestigial structures are reduced features inherited from ancestors in which they had a larger or different function. They are not necessarily completely useless; their presence can still provide evidence of ancestry.',
'Paleontological evidence comes from fossils preserved in rocks. Fossils show organisms from different geological periods, document extinction and change, and include transitional forms with combinations of ancestral and derived features.',
'Embryological evidence compares development. Similarities in early developmental patterns among related groups can reflect shared ancestry. Avoid the outdated claim that an embryo literally passes through the adult stages of its ancestors.',
'Biochemical and molecular evidence compares DNA, RNA and proteins. More similar sequences generally indicate a more recent common ancestor, when comparisons involve suitable genes and account for evolutionary change.'
],
comparison:[{label:'Morphology',value:'Comparison of external form and body shape'},{label:'Comparative anatomy',value:'Homologous, analogous and vestigial structures'},{label:'Palaeontology',value:'Fossils and the history of life in rock layers'},{label:'Embryology',value:'Similarities in developmental patterns'},{label:'Biochemical',value:'DNA, RNA and protein sequence similarities'}],
analogy:'Think of evolution evidence as solving a family-history puzzle. Fossils are old photographs, anatomy compares inherited design, embryos show developmental similarities, and DNA is like comparing the spelling of a shared instruction manual.',
examFocus:'Very testable distinctions: homologous = same basic origin/plan, possibly different function; analogous = similar function, different origin; vestigial = reduced ancestral feature. Fossils are palaeontological evidence; DNA/protein comparisons are biochemical evidence.',
check:'The forelimbs of a whale, bat and human have the same basic bone arrangement but different functions. They are:',
options:['Analogous organs','Homologous organs','Unrelated structures','Acquired characters'],
answer:1,
why:'Their shared underlying structural plan reflects common ancestry, although the limbs have become adapted for different functions.'
},
'Lamarckism':{
title:'Lamarckism — use, disuse and inheritance of acquired characters',
hook:'Lamarck offered one of the earliest organised explanations for evolutionary change. Learn what he proposed, then compare it carefully with modern genetics.',
explanation:[
'Jean-Baptiste Lamarck proposed that organisms change in response to needs created by their environment. In his explanation, frequently used organs become more developed, while unused organs become reduced. This is called the principle of use and disuse.',
'Lamarck also proposed that acquired characters could be passed to offspring. An acquired character is a change an organism develops during its lifetime, rather than a genetic variant inherited from its parents.',
'The classic textbook illustration is the giraffe: Lamarck suggested that repeated stretching to reach leaves lengthened the neck and that this acquired increase was inherited by offspring.',
'Modern evolutionary biology does not accept Lamarck’s general mechanism as the explanation for inherited evolutionary change. In populations, heritable genetic variation exists, and natural selection can make some variants more common over generations.',
'Be precise: organisms can show environmentally induced changes, and some epigenetic effects can sometimes persist across generations, but this does not validate the broad claim that use-built body changes routinely become inherited genetic adaptations.'
],
comparison:[{label:'Scientist',value:'Jean-Baptiste Lamarck'},{label:'Principle 1',value:'Use and disuse of organs'},{label:'Principle 2',value:'Inheritance of acquired characters'},{label:'Classic example',value:'Giraffe neck lengthening by repeated stretching (historical illustration)'},{label:'Modern view',value:'Not accepted as the general mechanism of adaptive evolution'}],
analogy:'Imagine practising a skill and becoming better at it. Lamarck’s historical idea would predict that the acquired improvement itself is inherited by children. Modern genetics instead asks whether inherited DNA variants affect the trait and reproductive success.',
examFocus:'Associate Lamarck with use and disuse plus inheritance of acquired characters. The giraffe example is commonly used. Contrast with Darwin: natural selection acts on heritable variation already present in a population.',
check:'Which idea is central to Lamarckism?',
options:['Natural selection acting on inherited variation','Inheritance of acquired characters','Random genetic drift only','DNA replication creates every adaptation on demand'],
answer:1,
why:'Lamarck proposed that acquired characteristics, influenced by use and disuse, could be inherited.'
},
'Darwinism':{
title:'Darwinism — evolution by natural selection',
hook:'Darwin’s key insight was that individuals vary, some of that variation is heritable, and organisms produce more offspring than can all survive and reproduce.',
explanation:[
'Individuals within a population are not identical. They vary in characteristics such as size, colour, physiology and behaviour. Some of these differences are heritable.',
'Organisms generally produce more offspring than the environment can support. Because resources are limited, individuals face competition and different chances of surviving and reproducing.',
'Natural selection occurs when individuals with heritable traits that improve reproductive success leave, on average, more offspring. Those traits can become more common in later generations.',
'Adaptation is a population-level outcome across generations. An individual does not evolve a useful inherited feature simply because it needs one; selection changes the frequency of inherited variants in populations.',
'Darwin published On the Origin of Species in 1859. Alfred Russel Wallace independently developed a similar idea of natural selection, and their work was jointly presented in 1858.'
],
comparison:[{label:'Scientist',value:'Charles Darwin; Alfred Russel Wallace independently proposed natural selection'},{label:'Core process',value:'Natural selection'},{label:'Raw material',value:'Heritable variation within populations'},{label:'Outcome',value:'Differential reproductive success changes trait frequencies over generations'},{label:'Publication',value:'Darwin’s On the Origin of Species, 1859'}],
analogy:'Picture a population of insects with inherited colour differences living on different backgrounds. If predators more often spot one colour, individuals with better camouflage may leave more offspring. Over generations, the better-camouflaged colour can become more common.',
examFocus:'Remember the conditions: variation, heritability, overproduction/competition and differential reproductive success. Natural selection acts on phenotypes, while evolutionary change is measured in populations over generations. Selection is not purposeful or aimed at perfection.',
check:'Natural selection directly leads to evolutionary change when:',
options:['Individuals change because they want to adapt','Heritable traits associated with greater reproductive success become more common','All individuals reproduce equally','Acquired muscle size is automatically inherited'],
answer:1,
why:'Natural selection changes the frequency of heritable traits because some individuals leave more offspring than others.'
},
'Neo-Darwinism':{
title:'Neo-Darwinism — the modern synthetic theory',
hook:'Darwin explained natural selection but did not know the genetic mechanism of inheritance. Neo-Darwinism connects selection with Mendelian genetics and population genetics.',
explanation:[
'The modern synthesis developed mainly during the twentieth century. It combined Darwinian natural selection with Mendelian inheritance, genetics, population biology and evidence from other fields.',
'Mutation creates new alleles. Recombination during sexual reproduction reshuffles existing alleles into new combinations. These processes generate genetic variation on which evolutionary forces can act.',
'Natural selection changes allele frequencies when heritable differences affect reproductive success. Genetic drift changes allele frequencies by chance, especially in small populations. Gene flow moves alleles between populations through migration and reproduction.',
'Over long periods, accumulated genetic differences and reproductive isolation can contribute to the formation of new species. Speciation is not caused by one single mechanism in every case.',
'Evolution in population genetics is commonly defined as a change in allele frequencies in a population across generations. Individuals develop and acclimatise; populations evolve.'
],
comparison:[{label:'Foundation',value:'Darwinian natural selection + Mendelian genetics'},{label:'Sources of variation',value:'Mutation and recombination'},{label:'Evolutionary forces',value:'Natural selection, genetic drift, gene flow and mutation'},{label:'Unit of evolution',value:'Population (changes in allele frequencies)'},{label:'Major outcome',value:'Adaptation and, with isolation and divergence, speciation'}],
analogy:'Imagine a deck of cards representing alleles. Mutation introduces a new card, recombination shuffles combinations, migration moves cards between groups, drift changes a small group by chance, and selection makes some cards more likely to be passed on.',
examFocus:'Distinguish Darwinism from Neo-Darwinism: the modern synthesis explains inheritance and variation using genetics. Know mutation, recombination, selection, drift and gene flow. Evolution = change in allele frequencies across generations.',
check:'Which statement best defines evolution in population genetics?',
options:['A single organism grows during its lifetime','Allele frequencies change in a population over generations','An organism changes because it needs to','All mutations are beneficial'],
answer:1,
why:'Population genetics defines evolution as a change in allele frequencies in a population across generations.'
},
'Human evolution: Ramapithecus to modern man':{
title:'Human evolution — interpreting the fossil record',
hook:'Human evolution is a branching evolutionary history, not a straight ladder. Fossils and genetic evidence help reconstruct relationships among extinct hominins and modern humans.',
explanation:[
'Humans are primates and belong to the family Hominidae. Humans did not evolve from the monkeys or apes living today; humans and other living apes share common ancestors in the past.',
'Older textbooks often present a simple sequence beginning with Ramapithecus and moving through forms such as Australopithecus, Homo habilis, Homo erectus, Neanderthals and Homo sapiens. Modern evidence has revised many of these older diagrams.',
'Ramapithecus was once proposed as a human ancestor based on fragmentary jaw fossils. Later evidence showed that it is closely related to Sivapithecus, an extinct ape, so it is not generally treated as a direct human ancestor today.',
'Australopithecus species were early hominins that walked upright, while retaining relatively small brains. The famous “Lucy” fossil belongs to Australopithecus afarensis.',
'Homo habilis is associated with early stone-tool use and a larger brain than australopiths. Homo erectus had a more modern body proportion, spread beyond Africa, and is associated with more sophisticated tool traditions; evidence for fire use is often discussed.',
'Homo neanderthalensis was a close human relative in Eurasia, not simply a direct stage that every modern human passed through. Neanderthals and Homo sapiens interbred. Homo sapiens originated in Africa and later spread globally.',
'The fossil record is incomplete and new discoveries can change interpretations. Treat textbook “stages” as useful historical study labels, not as a guaranteed single-file chain of ancestors.'
],
comparison:[{label:'Ramapithecus',value:'Historically proposed as an ancestor; now generally regarded as an extinct ape related to Sivapithecus'},{label:'Australopithecus',value:'Early bipedal hominins; small brain relative to later Homo'},{label:'Homo habilis',value:'Early Homo; associated with early stone tools'},{label:'Homo erectus',value:'More modern body proportions; dispersed beyond Africa'},{label:'Neanderthals',value:'Close Eurasian human relatives; interbred with Homo sapiens'},{label:'Homo sapiens',value:'Our species; originated in Africa'}],
analogy:'Think of a branching tree rather than a staircase. Some branches ended in extinction, some overlapped in time, and a few groups exchanged genes. Modern humans are one surviving branch.',
examFocus:'CEE revision often asks names and broad features, but avoid the outdated claim that Ramapithecus is a proven direct ancestor. Remember Lucy = Australopithecus afarensis; Homo habilis = early tools; Homo erectus = wider dispersal; Homo sapiens = modern humans with African origin.',
check:'Which statement about human evolution is most accurate?',
options:['Human evolution was a straight line with no side branches','Modern humans evolved from living chimpanzees','Human evolution is branching, and modern humans share common ancestors with other apes','Neanderthals were simply modern humans’ direct ancestors'],
answer:2,
why:'Human evolution is a branching process. Humans and other living apes share common ancestors; one living ape species did not turn into humans.'
}

}
