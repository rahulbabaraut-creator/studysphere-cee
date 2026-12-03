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
,'Epithelial tissue: structure, location and function':{
title:'Epithelial tissue — the body’s covering and lining',
hook:'Imagine the lining of your mouth, the surface of your skin and the tiny air sacs in your lungs. They are all protected or lined by epithelial tissue, but their cell shapes are adapted to different jobs.',
explanation:[
'Epithelial tissue covers body surfaces, lines cavities and forms glands. Its cells are tightly packed with very little extracellular matrix between them. This arrangement creates a continuous sheet that can protect, absorb, secrete or exchange substances.',
'Epithelial cells show polarity: an apical surface faces a lumen or the outside, while the basal surface is attached to a basement membrane. The basement membrane supports and anchors the epithelium. Epithelial tissue is avascular, so nutrients diffuse from connective tissue underneath.',
'Classification uses two questions. First, how many layers? Simple epithelium has one layer; stratified epithelium has several layers. Second, what is the shape of the surface cells? Squamous cells are flat, cuboidal cells are cube-like, and columnar cells are taller than they are wide.',
'Simple squamous epithelium allows rapid diffusion and filtration, for example in alveoli and the lining of blood vessels (endothelium). Simple cuboidal epithelium commonly lines kidney tubules and small ducts, where absorption and secretion occur.',
'Simple columnar epithelium lines much of the digestive tract and is specialised for absorption and secretion. Cilia may move material along a surface, as in parts of the respiratory tract. Stratified squamous epithelium protects against friction; it occurs in the epidermis (keratinised) and the mouth or oesophagus (non-keratinised).',
'Glandular epithelium forms glands. Exocrine glands release products through ducts, while endocrine glands release hormones into the surrounding tissue fluid and blood. Goblet cells are unicellular mucus-secreting glands.'
],
comparison:[{label:'Simple squamous',value:'One thin layer; diffusion/filtration; alveoli and capillaries'},{label:'Simple cuboidal',value:'Cube-shaped cells; secretion/absorption; kidney tubules'},{label:'Simple columnar',value:'Tall cells; absorption/secretion; intestine'},{label:'Ciliated epithelium',value:'Cilia move material; parts of respiratory tract and oviduct'},{label:'Stratified squamous',value:'Many layers; protection from abrasion; skin, mouth and oesophagus'},{label:'Glandular',value:'Secretion; endocrine and exocrine glands'}],
analogy:'Think of epithelial tissue as tiles covering a floor. A single thin layer is useful when substances must pass through quickly; many layers make a tougher protective covering.',
examFocus:'Identify epithelium by layers, cell shape, location and function. Alveoli = simple squamous; kidney tubules = simple cuboidal; intestine = simple columnar; epidermis = keratinised stratified squamous. Epithelium is avascular and rests on a basement membrane.',
check:'Which epithelial type is best suited for rapid diffusion in the alveoli?',
options:['Stratified squamous','Simple squamous','Simple cuboidal','Transitional'],answer:1,
why:'Simple squamous epithelium is only one thin layer of flattened cells, minimising the diffusion distance for gas exchange.'
}
,'Connective tissue: structure, location and function':{
title:'Connective tissue — support, binding and transport',
hook:'Bone, blood, fat, tendons and the soft tissue beneath your skin look very different. They belong to one broad family because their cells are embedded in an extracellular matrix.',
explanation:[
'Connective tissue connects, supports, protects, stores energy and transports substances. Unlike epithelium, it usually contains abundant extracellular matrix. The matrix consists of ground substance and protein fibres, mainly collagen, elastic and reticular fibres.',
'Cells are scattered through the matrix rather than forming a tightly packed sheet. Fibroblasts produce fibres and ground substance; adipocytes store fat; macrophages engulf particles; mast cells release substances involved in inflammation.',
'Loose areolar connective tissue fills spaces, wraps organs and binds epithelium to underlying structures. Adipose tissue stores energy, cushions organs and helps insulate the body. Dense regular connective tissue has parallel collagen bundles, making tendons strong in one direction and ligaments able to connect bones.',
'Cartilage has a firm but flexible matrix and chondrocytes sit in spaces called lacunae. It provides support and reduces friction at joints. Cartilage is avascular, so nutrients diffuse through its matrix. Bone has a hard mineralised matrix containing calcium salts and collagen; osteocytes occupy lacunae and bone supports and protects the body.',
'Blood is a fluid connective tissue. Its plasma is the liquid matrix; red blood cells transport respiratory gases, white blood cells participate in defence, and platelets help clotting. Lymph is another fluid connective tissue involved in fluid return and immunity.',
'Classify connective tissue by matrix and function: connective tissue proper (loose and dense), supporting connective tissue (cartilage and bone), and fluid connective tissue (blood and lymph).'
],
comparison:[{label:'Areolar',value:'Loose fibres; packing and binding beneath epithelia'},{label:'Adipose',value:'Adipocytes; energy storage, insulation and cushioning'},{label:'Tendon',value:'Dense regular collagen; muscle to bone'},{label:'Ligament',value:'Dense connective tissue; bone to bone'},{label:'Cartilage',value:'Firm flexible matrix; support and smooth joint surfaces'},{label:'Bone',value:'Mineralised matrix; support, protection and mineral storage'},{label:'Blood',value:'Fluid matrix (plasma); transport and defence'}],
analogy:'The extracellular matrix is like the material between bricks. In bone it is reinforced like concrete; in cartilage it is springy; in blood it is fluid so cells can travel.',
examFocus:'Tendon connects muscle to bone; ligament connects bone to bone. Cartilage is avascular and contains chondrocytes in lacunae. Bone matrix is mineralised. Blood is connective tissue with plasma as its matrix.',
check:'Which tissue connects a skeletal muscle to a bone?',
options:['Ligament','Tendon','Cartilage','Areolar tissue'],answer:1,
why:'Tendons connect muscle to bone. Ligaments connect one bone to another bone.'
}
,'Muscular tissue: types, structure and function':{
title:'Muscular tissue — specialised for contraction',
hook:'Your heart beats without conscious effort, your intestine moves food, and your skeletal muscles move your limbs. All rely on cells that can contract.',
explanation:[
'Muscular tissue is made of elongated cells called muscle fibres. Their contractile proteins, actin and myosin, interact to generate force. Muscle tissue produces movement, maintains posture, moves substances through organs and generates heat.',
'Skeletal muscle is usually attached to bones by tendons. Its fibres are long, cylindrical, striated and multinucleate. It is generally under voluntary control, although reflexes can activate it without a deliberate decision.',
'Cardiac muscle forms the myocardium of the heart. Its cells are striated, branched and usually have one central nucleus. Intercalated discs connect neighbouring cells and help the heart contract in a coordinated rhythm. Cardiac muscle is involuntary.',
'Smooth muscle occurs in the walls of hollow organs such as the intestine, blood vessels, urinary bladder and uterus. Its cells are spindle-shaped, lack visible striations and usually have one central nucleus. It is involuntary and often contracts slowly for sustained periods.',
'Do not confuse striation with voluntary control: cardiac muscle is striated but involuntary. Skeletal muscle is striated and usually voluntary; smooth muscle is non-striated and involuntary.',
'Muscle contraction depends on calcium ions and ATP. In skeletal muscle, a motor neuron signal triggers calcium release inside the fibre; actin and myosin then slide relative to each other, shortening sarcomeres. The filaments themselves do not become shorter.'
],
comparison:[{label:'Skeletal',value:'Striated; long cylindrical fibres; many nuclei; usually voluntary; attached to skeleton'},{label:'Cardiac',value:'Striated; branched cells; central nucleus; intercalated discs; involuntary; heart'},{label:'Smooth',value:'Non-striated; spindle-shaped; one nucleus; involuntary; hollow organs'}],
analogy:'Skeletal muscle is like a team you can usually command, cardiac muscle is an automatic coordinated pump, and smooth muscle is the slow motor in the walls of internal tubes.',
examFocus:'Cardiac muscle has intercalated discs and is involuntary despite being striated. Skeletal muscle is multinucleate and striated. Smooth muscle is spindle-shaped and non-striated. Actin and myosin are the main contractile proteins.',
check:'Which muscle tissue is striated but involuntary and has intercalated discs?',
options:['Smooth','Skeletal','Cardiac','Tendon'],answer:2,
why:'Cardiac muscle is striated and involuntary. Intercalated discs mechanically and electrically connect cardiac cells.'
}
,'Nervous tissue: structure, location and function':{
title:'Nervous tissue — receiving and transmitting information',
hook:'When you touch something hot, sensory information travels to the nervous system and signals help coordinate a response. Nervous tissue is specialised for communication.',
explanation:[
'Nervous tissue forms the brain, spinal cord and nerves. It contains neurons, which receive and transmit signals, and neuroglia (glial cells), which support, protect, nourish and insulate neurons.',
'A typical neuron has a cell body (soma) containing the nucleus, dendrites that receive many incoming signals, and an axon that carries an electrical signal away from the cell body toward another cell.',
'Many axons are surrounded by a myelin sheath, a lipid-rich insulating layer formed by glial cells. In the peripheral nervous system, Schwann cells form myelin; in the central nervous system, oligodendrocytes do. Gaps between myelin segments are nodes of Ranvier, where action potentials are regenerated during saltatory conduction.',
'Neurons communicate at synapses. At a chemical synapse, an arriving electrical impulse causes neurotransmitter release from the presynaptic terminal. The transmitter crosses the synaptic cleft and binds receptors on the postsynaptic cell.',
'Neurons can be classified structurally as multipolar, bipolar or unipolar/pseudounipolar. Functionally, sensory neurons carry information toward the central nervous system, motor neurons carry commands toward effectors, and interneurons connect neurons within the CNS.',
'Neuroglia are not simply “glue”. They maintain the neural environment, form myelin, provide support and participate in defence and repair. They are essential for normal nervous-system function.'
],
comparison:[{label:'Cell body',value:'Contains nucleus and most organelles'},{label:'Dendrites',value:'Usually receive incoming signals'},{label:'Axon',value:'Conducts impulses away from the cell body'},{label:'Myelin',value:'Insulates axon and increases conduction speed'},{label:'Synapse',value:'Junction where a neuron communicates with another cell'},{label:'Neuroglia',value:'Support, protect, nourish and insulate neurons'}],
analogy:'A neuron resembles a communication cable: dendrites are input branches, the cell body integrates information, and the axon carries the output. A synapse is the hand-off point to the next cell.',
examFocus:'Label neuron: dendrites, soma, nucleus, axon, myelin sheath, nodes of Ranvier and axon terminals. Schwann cells myelinate PNS axons; oligodendrocytes myelinate CNS axons. Chemical synapses use neurotransmitters.',
check:'Which part of a typical neuron usually carries impulses away from the cell body?',
options:['Dendrite','Axon','Nucleus','Dendritic spine'],answer:1,
why:'The axon conducts action potentials away from the soma toward terminals and target cells.'
}


,'Cell wall and cell membrane: composition, structure and functions':{
title:'Cell boundary — wall and membrane',
hook:'Every cell needs a boundary. The plasma membrane controls exchange with the surroundings, while a cell wall gives additional support in organisms that possess one.',
explanation:[
'The plasma membrane is a selectively permeable boundary found in all cells. It consists mainly of a phospholipid bilayer with proteins, cholesterol in many animal cells, and carbohydrate groups attached to some lipids and proteins.',
'Each phospholipid has a hydrophilic phosphate head and hydrophobic fatty-acid tails. In water, the heads face the watery environments and the tails point inward, forming a bilayer. This arrangement creates a flexible barrier.',
'The fluid-mosaic model describes proteins embedded in or associated with a dynamic lipid bilayer. Some proteins act as channels or carriers, some act as receptors, and others function as enzymes or anchors.',
'Substances cross membranes by different routes. Simple diffusion moves substances down a concentration gradient; facilitated diffusion uses membrane proteins but does not directly require cellular energy; active transport moves substances against a gradient and requires energy directly or indirectly.',
'Plant, fungal and bacterial cells have cell walls outside the plasma membrane, but their wall chemistry differs. Plant cell walls are mainly cellulose, fungal walls contain chitin, and most bacterial walls contain peptidoglycan.',
'A plant cell wall provides shape, mechanical support and resistance to excessive swelling. It is generally porous to water and many small solutes, so it is not the same selectively controlling barrier as the plasma membrane.'
],
comparison:[
{label:'Plasma membrane',value:'Phospholipid bilayer with proteins; selectively permeable; present in all cells'},
{label:'Plant cell wall',value:'Mainly cellulose; support and protection outside the membrane'},
{label:'Fungal cell wall',value:'Contains chitin'},
{label:'Bacterial cell wall',value:'Usually contains peptidoglycan'},
{label:'Fluid-mosaic model',value:'Dynamic lipid bilayer with mobile and embedded proteins'}
],
analogy:'Think of the cell wall as the supportive outer fence and the plasma membrane as the guarded gate that regulates what enters and leaves.',
examFocus:'All cells have a plasma membrane. Plant walls contain cellulose, fungal walls contain chitin and bacterial walls usually contain peptidoglycan. The fluid-mosaic model was proposed by Singer and Nicolson in 1972.',
check:'Which structure is selectively permeable and present in every cell?',
options:['Cellulose wall','Plasma membrane','Middle lamella','Chitin wall'],answer:1,
why:'The plasma membrane is universal to cells and regulates movement between the cell and its surroundings.'
}
,'Avogadro’s law and mole concept':{
title:'The mole concept — counting particles in chemistry',
hook:'Atoms and molecules are far too small to count one by one in a laboratory. Chemists solve this by using the mole, a counting unit that connects microscopic particles to measurable mass.',
explanation:[
'One mole contains exactly 6.02214076 × 10²³ specified entities. This number is the Avogadro constant. The entities may be atoms, molecules, ions, electrons or formula units, so always state what is being counted.',
'Molar mass is the mass of one mole of a substance, expressed in g mol⁻¹ in common school calculations. For example, the molar mass of water is approximately 18 g mol⁻¹, so 18 g of water contains about one mole of water molecules.',
'The key relationship is n = m/M, where n is amount in moles, m is sample mass in grams and M is molar mass in g mol⁻¹. Rearranging gives m = nM.',
'The number of particles is N = nNₐ. If a sample contains 0.5 mol of oxygen molecules, it contains 0.5 × 6.022 × 10²³ molecules. Each O₂ molecule has two oxygen atoms, so the number of oxygen atoms is twice the number of molecules.',
'Avogadro’s law states that equal volumes of all gases, at the same temperature and pressure, contain equal numbers of molecules. Therefore, at fixed temperature and pressure, gas volume is proportional to the amount of gas: V ∝ n.',
'At standard school-level conditions, use the molar gas volume specified by the question. Do not assume a particular STP convention unless it is stated, because textbooks may use different reference temperatures and pressures.'
],
comparison:[
{label:'Avogadro constant',value:'6.02214076 × 10²³ entities per mole'},
{label:'Moles from mass',value:'n = m / M'},
{label:'Particles from moles',value:'N = n × Nₐ'},
{label:'Avogadro’s law',value:'At fixed temperature and pressure, V ∝ n'},
{label:'Molar mass',value:'Mass of one mole; commonly expressed in g mol⁻¹'}
],
analogy:'A dozen means 12 objects regardless of whether you count eggs or pencils. A mole is the same idea on an enormous scale: it counts a fixed number of specified particles.',
examFocus:'Never confuse molar mass with molecular mass: molar mass is mass per mole. Track whether the question asks for molecules, atoms or ions. For O₂, one molecule contains two oxygen atoms.',
check:'How many moles are present in 36 g of water? (Molar mass = 18 g mol⁻¹)',
options:['0.5 mol','1 mol','2 mol','18 mol'],answer:2,
why:'n = m/M = 36/18 = 2 mol.'
}
,'Newton’s laws and equilibrium':{
title:'Newton’s laws — connect force to motion',
hook:'When a bus starts, brakes or turns, your body responds because motion changes only when there is a net external force. Newton’s laws give us a systematic way to analyse this.',
explanation:[
'Newton’s first law says that an object remains at rest or continues moving with constant velocity in a straight line unless acted on by a non-zero net external force. This tendency to resist changes in motion is inertia.',
'Newton’s second law states that the net force equals the rate of change of momentum. For constant mass, this becomes ΣF = ma. Acceleration points in the direction of the net force, not necessarily in the direction of motion.',
'Newton’s third law says that when body A exerts a force on body B, body B simultaneously exerts an equal-magnitude, opposite-direction force on body A. The pair acts on two different bodies, so the forces do not cancel on a single free-body diagram.',
'To solve a force problem, isolate one object and draw a free-body diagram. Show only forces acting on that object: weight, normal reaction, tension, friction and any applied force. Resolve angled forces into components when needed.',
'An object is in translational equilibrium when the vector sum of all external forces is zero. In two dimensions, this means ΣFx = 0 and ΣFy = 0. The object may be at rest or move with constant velocity.',
'For rotational equilibrium, the net torque about a suitable axis must also be zero. A rigid body in complete static equilibrium therefore has both zero resultant force and zero resultant torque.'
],
comparison:[
{label:'First law',value:'Inertia; zero net force means constant velocity'},
{label:'Second law',value:'ΣF = ma for constant mass'},
{label:'Third law',value:'Equal and opposite interaction forces act on different bodies'},
{label:'Translational equilibrium',value:'ΣFx = 0 and ΣFy = 0'},
{label:'Rotational equilibrium',value:'Net torque Στ = 0'}
],
analogy:'A book resting on a table has weight downward and a normal force upward. These balance, so the net force is zero. The forces are not an action–reaction pair because both act on the book.',
examFocus:'Draw a separate free-body diagram for each object. Normal force is not always equal to weight; it depends on the situation. Third-law forces act on different bodies and therefore never cancel on one body’s diagram.',
check:'A body moves in a straight line at constant velocity. What is its net force?',
options:['Equal to its weight','Zero','Increasing with time','Opposite to its velocity'],answer:1,
why:'Constant velocity means zero acceleration, so the net force is zero by Newton’s second law.'
}
,'Number series and missing terms':{
title:'Number series — discover the rule, not just the next number',
hook:'A number series is a sequence built by a rule. In MAT, the challenge is to identify the simplest consistent pattern quickly and verify it against every term.',
explanation:[
'Begin by calculating the difference between consecutive terms. If the first differences are constant, the series is arithmetic. For example, 4, 7, 10, 13 increases by 3 each time.',
'If the first differences are not constant, calculate the differences again. Constant second differences often indicate a quadratic pattern. For example, 1, 4, 9, 16 has first differences 3, 5, 7 and second differences 2, 2.',
'If differences do not reveal the rule, test multiplication or division. A sequence such as 3, 6, 12, 24 multiplies by 2 each time. Mixed operations may alternate, so compare odd-position and even-position terms separately.',
'Look for familiar number families: squares (1, 4, 9, 16), cubes (1, 8, 27, 64), primes (2, 3, 5, 7, 11), triangular numbers (1, 3, 6, 10) and Fibonacci-type addition (1, 1, 2, 3, 5, 8).',
'Some questions combine position and arithmetic, such as adding consecutive integers: +2, +3, +4, +5. Others alternate two rules, such as ×2 then +1. Write the operation between each pair rather than guessing from the first two terms.',
'Finally, test the proposed rule on all given terms and the answer options. Prefer the simplest rule that explains the complete sequence; do not invent a complicated rule that fits only the last pair.'
],
comparison:[
{label:'Constant first difference',value:'Arithmetic sequence; add or subtract the same number'},
{label:'Constant ratio',value:'Geometric sequence; multiply or divide by the same number'},
{label:'Second differences',value:'May indicate a quadratic pattern'},
{label:'Alternating pattern',value:'Check odd-position and even-position terms separately'},
{label:'Special sequences',value:'Squares, cubes, primes, triangular and Fibonacci-type numbers'}
],
analogy:'Treat the sequence like a small detective puzzle. First inspect the gaps, then ratios, then familiar number patterns, and only then test alternating or mixed rules.',
examFocus:'Check differences before trying complicated operations. If first differences are 3, 5, 7, the second differences are 2, 2. For alternating sequences, split odd and even positions into two mini-series.',
check:'Find the next term: 2, 6, 12, 20, 30, __',
options:['36','40','42','44'],answer:2,
why:'The differences are +4, +6, +8, +10; the next difference is +12, so 30 + 12 = 42.'
},
'DNA and RNA: composition, structure and functions':{
title:'DNA and RNA — the molecules of heredity',
hook:'DNA stores hereditary information, while different types of RNA help use that information to make functional products such as proteins.',
explanation:[
'A nucleotide is the building block of a nucleic acid. Each nucleotide contains a pentose sugar, a phosphate group and a nitrogenous base. DNA contains deoxyribose and the bases adenine, thymine, guanine and cytosine. RNA contains ribose and usually uses uracil instead of thymine.',
'DNA is generally a double helix made of two antiparallel polynucleotide strands. The sugar-phosphate backbones lie on the outside and the bases face inward. Adenine pairs with thymine through two hydrogen bonds, while guanine pairs with cytosine through three.',
'The two DNA strands are complementary. If one strand has the sequence 5′-A T G C-3′, its paired strand is 3′-T A C G-5′. Complementary base pairing allows accurate copying of genetic information during replication.',
'RNA is usually single-stranded, although it can fold into complex shapes. Messenger RNA (mRNA) carries a coding message, transfer RNA (tRNA) brings amino acids to the ribosome, and ribosomal RNA (rRNA) forms a structural and catalytic part of ribosomes.',
'In the usual flow of genetic information, DNA can be transcribed into RNA, and mRNA can be translated into a polypeptide. Some viruses use RNA as their genetic material, so DNA is not the genetic material of every virus.'
],
comparison:[
{label:'Sugar',value:'DNA: deoxyribose · RNA: ribose'},
{label:'Bases',value:'DNA: A, T, G, C · RNA: A, U, G, C'},
{label:'Typical structure',value:'DNA: double-stranded helix · RNA: usually single-stranded'},
{label:'Main role',value:'DNA: long-term information storage · RNA: information transfer and functional roles'},
{label:'Base pairing',value:'DNA: A–T and G–C · RNA commonly pairs A–U and G–C'}
],
analogy:'DNA is like a protected master instruction archive. mRNA is a working copy of one instruction, tRNA delivers the required amino-acid building blocks, and rRNA helps form the protein-making machine.',
examFocus:'Remember the nucleotide components, the sugar and base differences between DNA and RNA, antiparallel strands, complementary base pairing and the three major RNA types. A common trap is confusing the number of hydrogen bonds: A–T has two, G–C has three.',
check:'Which RNA carries amino acids to the ribosome during translation?',
options:['mRNA','tRNA','rRNA','DNA'],answer:1,
why:'Transfer RNA carries a specific amino acid and uses its anticodon to pair with a codon on mRNA.'
},
'Mendelian genetics: terminology and laws of inheritance':{
title:'Mendelian genetics — how alleles are inherited',
hook:'Mendelian genetics explains how alternative forms of a gene are passed from parents to offspring and how predictable ratios can arise in crosses.',
explanation:[
'A gene is a unit of heredity, and alleles are alternative forms of a gene at the same locus. In a diploid organism, an individual generally carries two alleles for an autosomal gene, one inherited from each parent.',
'Genotype describes the alleles an organism carries. Phenotype describes the observable trait, which can be influenced by both genotype and environment. An individual with two identical alleles is homozygous; one with two different alleles is heterozygous.',
'In complete dominance, a dominant allele determines the phenotype in a heterozygote, while the recessive phenotype appears only when the individual has two recessive alleles. Dominant does not mean more common, stronger or better.',
'Mendel’s law of segregation states that the two alleles of a gene separate during gamete formation, so each gamete receives one allele. At fertilisation, alleles combine again in the offspring.',
'For a monohybrid cross Aa × Aa under complete dominance, the expected genotypes are 1 AA : 2 Aa : 1 aa. The expected phenotype ratio is 3 dominant : 1 recessive, assuming equal viability and ordinary Mendelian inheritance.',
'The law of independent assortment applies to genes whose alleles assort independently, such as genes on different chromosomes or sufficiently far apart on the same chromosome. Closely linked genes may not show the classic independent-assortment ratios.'
],
comparison:[
{label:'Gene',value:'A hereditary unit associated with a functional product'},
{label:'Allele',value:'An alternative form of a gene at a locus'},
{label:'Genotype',value:'The allele combination carried by an organism'},
{label:'Phenotype',value:'Observable characteristics arising from genotype and environment'},
{label:'Homozygous / heterozygous',value:'Two identical alleles / two different alleles'}
],
analogy:'Think of a gene as a recipe location and alleles as different versions of that recipe. The pair you inherit contributes to the outcome, but the environment can also influence the final observable trait.',
examFocus:'Practise separating genotype ratio from phenotype ratio. For Aa × Aa, 1:2:1 is the genotype ratio and 3:1 is the phenotype ratio under complete dominance. Remember that dominant does not mean common, and independent assortment has conditions.',
check:'For Aa × Aa under complete dominance, what is the expected phenotypic ratio?',
options:['1:2:1','3:1','1:1','9:3:3:1'],answer:1,
why:'Three offspring combinations (AA, Aa and Aa) show the dominant phenotype, while aa shows the recessive phenotype.'
},
'Photosynthesis: significance and photosynthetic pigments':{
title:'Photosynthesis — capturing light energy',
hook:'Photosynthesis converts light energy into chemical energy stored in organic molecules. It supports most food chains and releases oxygen in oxygenic photosynthesis.',
explanation:[
'In plants, photosynthesis mainly occurs in chloroplasts. Chlorophyll and accessory pigments absorb light at different wavelengths. The absorbed energy drives reactions that ultimately support the synthesis of carbohydrates.',
'The light-dependent reactions occur in the thylakoid membranes. Light excites electrons in photosystems II and I. Water is split at photosystem II, releasing oxygen, protons and electrons. Electron transport helps establish a proton gradient used by ATP synthase to make ATP.',
'In non-cyclic electron flow, electrons ultimately reduce NADP⁺ to NADPH. ATP and NADPH are then used in the Calvin–Benson cycle in the stroma. The Calvin cycle fixes carbon dioxide and uses energy to produce triose phosphate, which can be used to form carbohydrates.',
'Chlorophyll a is the primary reaction-centre pigment in oxygenic photosynthesis. Chlorophyll b and carotenoids act as accessory pigments by absorbing additional wavelengths and transferring energy to reaction centres. Carotenoids also help protect photosynthetic structures from excess light.',
'Photosynthesis is affected by light intensity, carbon dioxide concentration, temperature, water availability and pigment condition. A limiting factor can restrict the rate even when other factors are favourable.'
],
comparison:[
{label:'Light reactions',value:'Thylakoid membranes · produce ATP and NADPH · release O₂ from water'},
{label:'Calvin–Benson cycle',value:'Chloroplast stroma · fixes CO₂ · uses ATP and NADPH'},
{label:'Chlorophyll a',value:'Primary photosynthetic pigment in reaction centres'},
{label:'Accessory pigments',value:'Chlorophyll b and carotenoids broaden light absorption'},
{label:'Oxygen source',value:'O₂ released in oxygenic photosynthesis comes from water splitting'}
],
analogy:'The light reactions charge reusable energy carriers, ATP and NADPH. The Calvin cycle uses that stored energy to build carbon-containing molecules from carbon dioxide.',
examFocus:'Know the location and products of the two stages, the role of photosystems I and II, the origin of released oxygen, and the difference between chlorophyll a and accessory pigments.',
check:'The oxygen released during oxygenic photosynthesis comes directly from:',
options:['Carbon dioxide','Glucose','Water','Chlorophyll'],answer:2,
why:'Water is split during the light-dependent reactions at photosystem II, releasing molecular oxygen.'
},
'Chemical equilibrium, law of mass action, Kc and Kp':{
title:'Chemical equilibrium — a dynamic balance',
hook:'At equilibrium, a reversible reaction has not stopped. Forward and reverse reactions continue at equal rates, so macroscopic concentrations remain constant.',
explanation:[
'A reversible reaction can proceed in both directions. In a closed system, the forward reaction may initially be faster, but as products accumulate the reverse reaction rate increases. Equilibrium is reached when the two rates become equal.',
'For aA + bB ⇌ cC + dD, the concentration equilibrium constant is Kc = [C]^c[D]^d / ([A]^a[B]^b), with equilibrium concentrations raised to their stoichiometric coefficients. Pure solids and pure liquids are omitted from this expression.',
'For gaseous equilibria, Kp is written using equilibrium partial pressures. For an ideal-gas reaction, Kp = Kc(RT)^Δn, where Δn is the total gaseous product coefficients minus the total gaseous reactant coefficients.',
'A large K value indicates that products are favoured at equilibrium; a small K value indicates reactants are favoured. The value does not tell how quickly equilibrium is reached.',
'Le Chatelier’s principle predicts how an equilibrium position responds to a disturbance. Adding a reactant tends to shift the system toward products; increasing pressure favours the side with fewer moles of gas. A catalyst speeds both directions and helps equilibrium be reached sooner, but does not change K or the equilibrium composition at a fixed temperature.'
],
comparison:[
{label:'Dynamic equilibrium',value:'Forward rate = reverse rate; concentrations remain constant'},
{label:'Kc',value:'Equilibrium expression using molar concentrations'},
{label:'Kp',value:'Equilibrium expression using partial pressures of gases'},
{label:'Temperature',value:'Changes the equilibrium constant'},
{label:'Catalyst',value:'Changes the rate of reaching equilibrium, not K'}
],
analogy:'Imagine two escalators moving people between floors. If people move upward and downward at equal rates, the number of people on each floor stays constant even though movement continues.',
examFocus:'Write the equilibrium expression carefully using coefficients as powers. Omit pure solids and liquids. Remember: only temperature changes the value of the equilibrium constant for a given reaction; a catalyst does not.',
check:'What happens to the equilibrium constant when a catalyst is added at constant temperature?',
options:['It increases','It decreases','It remains unchanged','It becomes zero'],answer:2,
why:'A catalyst lowers activation energy for both forward and reverse reactions. It changes how quickly equilibrium is reached, not the equilibrium constant.'
}

}


export type TeacherLessonSection={heading:string;body:string;example?:string;pause?:string}
export type TeacherLesson={sections:TeacherLessonSection[];commonMistake:string;memoryLine:string}
export const teacherLessons:Record<string,TeacherLesson>={
'Origin of life: Oparin–Haldane theory':{
sections:[
{heading:'The big mystery: where did the first life come from?',body:'Picture Earth billions of years ago. No forests, no animals, no people — just oceans, gases, rocks and energy. The question is: how could chemistry slowly become the first simple living system?',example:'Keep one question in mind as we learn: how do non-living ingredients become organised enough to behave like life?',pause:'Is this the same question as how humans evolved? No. This is about the beginning of life itself.'},
{heading:'Step 1 — early Earth was a very different place',body:'The atmosphere was not like the air we breathe today. Oparin and Haldane proposed that it had little or no free oxygen and contained simple gases. Scientists still debate its exact composition, so remember this as their proposed model.',example:'Think of early Earth as a huge chemistry lab: water, gases, heat and energy were all interacting.'},
{heading:'Step 2 — energy helped make the ingredients',body:'Lightning, ultraviolet sunlight and heat could provide energy for chemical reactions. Those reactions may have produced small organic molecules — including amino acids, the building blocks used to make proteins.',pause:'Quick check: are amino acids alive? No. They are useful ingredients, not living things.'},
{heading:'Step 3 — small ingredients began to form bigger molecules',body:'Over time, simple organic molecules could join into larger, more complex molecules. Some of these materials may also have gathered together in droplets or tiny compartments.',example:'Imagine ingredients coming together in one bowl. They are not a living recipe yet, but they are no longer scattered separately.'},
{heading:'Step 4 — meet coacervates',body:'Oparin described tiny droplets called coacervates. They could collect organic molecules and show a few cell-like features, but they were not alive.',pause:'A droplet is not automatically a cell. Living systems need much more than a boundary.'},
{heading:'Put the whole story together',body:'The proposal is a gradual pathway: simple chemicals → organic building blocks → larger molecules → protocell-like structures → the earliest cells. This is the chemical evolution hypothesis; scientists are still investigating the exact steps.'}
],
commonMistake:'Coacervates were not living cells, and the theory did not create life in a laboratory. It proposes a gradual chemical pathway from non-living substances toward the earliest cells.',
memoryLine:'Oparin + Haldane = chemical evolution. Coacervates = cell-like droplets, not living cells.'
},
'Miller–Urey experiment':{
sections:[
{heading:'Why did Miller and Urey do this experiment?',body:'Oparin and Haldane had suggested that organic building blocks might form from simpler substances on early Earth. But a scientific proposal becomes stronger when we can test part of it. In 1953, Stanley Miller, under the guidance of Harold Urey, built an apparatus to test whether organic molecules could form under a proposed early-Earth environment. Notice the question: could building blocks form? They were not trying to make a complete living cell.',pause:'What part of the origin-of-life problem could a laboratory experiment realistically test?'},
{heading:'Read the apparatus like a story',body:'Start at the boiling flask. Water is heated and becomes vapour, representing water evaporating from an early ocean. That vapour moves into a chamber containing gases selected for the experiment’s proposed atmosphere. The gas chamber is where electrical sparks are passed through the mixture. The sparks provide energy, similar in broad idea to lightning.',example:'When you study the diagram, follow the path of the vapour and gas. Do not memorise the parts as disconnected labels: boiling flask → spark chamber → condenser → collection trap.'},
{heading:'What is the job of the condenser and trap?',body:'After the electrical discharge, the mixture passes through a condenser. Cooling changes the vapour back into liquid, like rain returning water to the collection system. The liquid flows into a trap, where products can collect instead of immediately returning to the spark chamber. This lets researchers analyse the compounds that formed. Each part has a purpose: heating, reaction, cooling and collection.'},
{heading:'What did the experiment actually show?',body:'After the apparatus operated, the collected liquid contained organic compounds, including amino acids. That result demonstrated that some organic building blocks can form abiotically under the particular simulated conditions. It supported one part of the chemical-evolution idea. It did not create living cells, organisms, proteins as functioning biological systems, or a complete self-replicating system.',pause:'If an MCQ says “Miller–Urey created life in a flask”, what is wrong with that statement?'},
{heading:'How should we interpret it today?',body:'The original experiment used a particular gas mixture. Scientists now debate whether the entire early atmosphere had exactly that composition. This does not erase the experiment’s result; it means we must state its conclusion carefully. It showed that organic compounds can arise from simpler substances in plausible experimental environments. Modern research explores other atmospheric, oceanic and geological settings too.'}
],
commonMistake:'The experiment produced amino acids and other organic compounds—not life. Do not confuse evidence for prebiotic synthesis with proof of the complete origin of life.',
memoryLine:'1953 — Miller + Urey — electric sparks — amino acids — no living cell.'
},
'Evidence of evolution: morphological, anatomical, paleontological, embryological and biochemical':{
sections:[
{heading:'How do scientists know evolution happened?',body:'Evolution happened over enormous periods, so we cannot watch the entire history directly. Instead, scientists compare evidence preserved in different places: body structures, fossils, embryos and molecules. The strength comes from independent lines of evidence pointing toward shared ancestry and change through time. Think of it as solving one large historical puzzle using several kinds of clues.',pause:'Why is it stronger to have several independent kinds of evidence than only one?'},
{heading:'1. Morphological evidence — compare the visible form',body:'Morphology is the study of form and external structure. When scientists compare body shape, arrangement of parts and other visible features, patterns may reveal relationships. But be careful: similar appearance alone does not always prove close ancestry. Similar environments can favour similar adaptations in organisms that are not closely related.'},
{heading:'2. Comparative anatomy — look beneath the surface',body:'Comparative anatomy examines internal structures. Homologous organs have the same basic structural plan because they were inherited from a common ancestor, even when they now perform different functions. For example, the forelimbs of humans, whales, bats and horses contain corresponding bones arranged in a similar pattern, adapted for grasping, swimming, flying or running.',example:'Analogy versus homology: bird wings and insect wings both help with flight, but their structural origins are different, so they are analogous as flight organs. The forelimbs of a human and whale share the same underlying bone plan, so they are homologous.'},
{heading:'Vestigial structures — inherited remnants',body:'A vestigial structure is reduced compared with the corresponding feature in ancestors or related organisms. It can still have a function; “vestigial” does not always mean completely useless. Its evolutionary importance is that it can preserve evidence of ancestry. Interpret the structure in context rather than assuming it has no role at all.'},
{heading:'3. Paleontological evidence — fossils are records of past life',body:'Palaeontology studies fossils: preserved remains, impressions or traces of organisms from the past. Fossils found in different rock layers document organisms that lived at different geological times. They reveal extinction, change and the appearance of new forms. Transitional fossils can show combinations of features that help connect major groups, although the fossil record is incomplete because fossilisation is rare.'},
{heading:'4. Embryological evidence — compare development carefully',body:'Embryology studies the development of an organism. Related groups can share features and developmental patterns during early development because they inherited parts of their developmental programme from common ancestors. This is evidence of relationship, but avoid the old oversimplification that an embryo literally repeats the adult stages of its ancestors. Development is evidence, not a replay of evolution.'},
{heading:'5. Biochemical evidence — compare molecules',body:'All organisms use DNA and proteins. Scientists can compare DNA, RNA and amino-acid sequences between species. When suitable sequences are very similar, that often supports a more recent common ancestor than when they are very different. Molecular evidence is powerful because it lets us compare organisms even when their external forms are very different.'},
{heading:'Join the five clues together',body:'Morphology compares visible form; comparative anatomy compares structural plans; fossils provide a record through geological time; embryology compares development; biochemistry compares molecules. No single example answers every evolutionary question, but together these fields create a consistent picture of common ancestry and evolutionary change.'}
],
commonMistake:'Homologous means shared underlying origin or structural plan; analogous means similar function but different origin. Do not mix these definitions.',
memoryLine:'Form, framework, fossils, foetuses, molecules: five different windows into evolutionary history.'
},
'Lamarckism':{
sections:[
{heading:'Meet Lamarck and the problem he tried to solve',body:'Jean-Baptiste Lamarck was one of the early scientists to propose a systematic explanation for how species change. He recognised that organisms are not fixed forever. His explanation was influential historically, but parts of its mechanism were later rejected as a general explanation for evolution. We study it because CEE may ask what he proposed and how it differs from Darwin’s explanation.',pause:'When you hear “acquired character”, does it mean a trait inherited at birth or a change developed during life?'},
{heading:'Principle 1 — use and disuse',body:'Lamarck proposed that an organ used frequently becomes more developed, while an organ used less becomes reduced. In his model, an organism’s needs and habits influence how its body changes during its lifetime. This is called the principle of use and disuse. Remember that this is Lamarck’s historical proposal, not the modern genetic explanation.'},
{heading:'Principle 2 — inheritance of acquired characters',body:'Lamarck then proposed that these acquired changes could be passed to offspring. An acquired character is a feature that develops during an individual’s lifetime rather than being inherited as a genetic variant from its parents. This second principle is what makes the theory different from simply saying that exercise or use can change a body.',example:'The textbook giraffe example: Lamarck suggested that ancestors repeatedly stretched to reach leaves, their necks became longer through use, and that acquired increase was inherited by their offspring.'},
{heading:'Why is the giraffe explanation not the modern view?',body:'A body change caused by use during one individual’s life does not automatically alter the DNA passed to its offspring. Modern evolutionary biology explains inherited adaptation through heritable variation in populations. If some inherited variants affect survival or reproductive success, natural selection can change how common those variants become over many generations.'},
{heading:'A careful modern qualification',body:'Environment can influence gene activity, and some epigenetic effects can sometimes persist across generations. But that does not validate Lamarck’s broad claim that use-built changes such as a longer neck are routinely inherited as adaptations. For CEE, learn Lamarck’s two principles accurately and distinguish them from modern evolutionary mechanisms.'}
],
commonMistake:'Do not confuse “an individual changes during its lifetime” with “a population evolves across generations”. Lamarck’s inheritance of acquired characters is not the accepted general mechanism.',
memoryLine:'Lamarck = use and disuse + inheritance of acquired characters.'
},
'Darwinism':{
sections:[
{heading:'Start with a population, not one individual',body:'Charles Darwin’s explanation begins with variation. Look at any population: individuals differ in size, colour, speed, resistance and behaviour. Some differences are inherited. A population is not made of identical copies, and that variation is the raw material on which natural selection can act.',pause:'If every individual in a population were genetically identical for a trait, could selection make that trait vary immediately?'},
{heading:'Step 1 — organisms produce more offspring than can survive',body:'Many organisms produce more offspring than the environment can support to adulthood and reproduction. Food, space, nesting sites and other resources are limited. This creates a struggle for existence—not necessarily constant fighting, but competition and different chances of surviving and reproducing.'},
{heading:'Step 2 — individuals with different traits leave different numbers of offspring',body:'Suppose some inherited variants help an organism survive in its environment or attract mates. Individuals carrying those variants may, on average, leave more offspring. This is differential reproductive success. Natural selection is not a conscious decision by nature; it is the result of consistent differences in survival and reproduction associated with heritable traits.',example:'Imagine beetles with inherited green and brown colours on a leafy background. If predators more often spot brown beetles, green beetles may survive and reproduce more. Across generations, green colour can become more common.'},
{heading:'Step 3 — the population changes over generations',body:'The individual beetle does not change its inherited colour because it wants to. Instead, individuals already differ, and some leave more offspring. Over many generations the population’s trait frequencies change. This is evolution by natural selection. Individuals are selected; populations evolve.'},
{heading:'Darwin, Wallace and the publication',body:'Alfred Russel Wallace independently developed a similar idea of natural selection. Their ideas were jointly presented in 1858. Darwin published On the Origin of Species in 1859. Darwin did not know the modern details of genes and DNA, which is why the modern synthesis later connected natural selection with genetics.'}
],
commonMistake:'Natural selection does not give organisms what they need. It acts on existing heritable variation, and the population changes over generations.',
memoryLine:'Variation + heritability + unequal reproductive success → natural selection.'
},
'Neo-Darwinism':{
sections:[
{heading:'What was missing from Darwin’s original explanation?',body:'Darwin explained how natural selection could favour some inherited traits, but he did not know the modern mechanism of genes and DNA. He could not fully explain how traits were inherited or how new heritable variation arose. Mendelian genetics later supplied an inheritance framework, and population genetics connected it to changes in populations.',pause:'What does genetics add to Darwin’s explanation?'},
{heading:'Mutation and recombination create genetic variation',body:'A mutation is a change in DNA that can create a new allele. Most mutations are neutral or harmful in a given context; some can be beneficial. Recombination during meiosis reshuffles existing alleles into new combinations. Mutation introduces new genetic variants, while recombination creates new combinations of variants already present.'},
{heading:'Natural selection changes frequencies non-randomly',body:'If an inherited variant affects reproductive success in a particular environment, individuals carrying it may leave more offspring. The allele can then become more common. Selection is non-random with respect to the effect of traits on reproductive success, although the appearance of mutations is not directed toward what an organism needs.'},
{heading:'Genetic drift changes frequencies by chance',body:'Genetic drift is a random change in allele frequencies due to chance sampling from one generation to the next. Its effect is strongest in small populations. A helpful example is a natural disaster that leaves only a small, unrepresentative group of survivors: the allele frequencies among survivors may differ from the original population by chance. This is the bottleneck effect.'},
{heading:'Gene flow moves alleles between populations',body:'Gene flow occurs when individuals or their gametes move between populations and reproduce. This transfers alleles from one population to another. It can make populations more genetically similar, although its effects depend on which alleles move and how often migration occurs.'},
{heading:'Put the modern synthesis together',body:'The modern synthesis combines Mendelian genetics with Darwinian natural selection. Mutation and recombination provide variation; natural selection, genetic drift and gene flow change allele frequencies. In population genetics, evolution is commonly described as a change in allele frequencies in a population across generations. Over time, divergence and reproductive isolation can contribute to speciation.'}
],
commonMistake:'Mutation is not produced because an organism needs it. Drift is random; natural selection is not random with respect to reproductive success.',
memoryLine:'Mutation makes new alleles; recombination reshuffles; selection favours; drift samples by chance; gene flow moves.'
},
'Human evolution: Ramapithecus to modern man':{
sections:[
{heading:'First, remove the biggest misconception',body:'Humans did not evolve from the chimpanzees, gorillas or monkeys living today. Humans and other living apes share common ancestors that lived in the past. Our lineage is one branch of a much larger primate family tree. Human evolution is branching, with many extinct relatives and overlapping species—not a straight ladder from one animal to the next.',pause:'If humans and chimpanzees share an ancestor, does that mean one modern species descended from the other? Explain.'},
{heading:'Why older textbooks begin with Ramapithecus',body:'Older textbooks often placed Ramapithecus near the beginning of a direct human-evolution sequence. It was proposed as a human ancestor based on jaw fragments and dental features. Later fossil evidence showed that Ramapithecus is closely related to Sivapithecus, an extinct ape, and it is not generally accepted as a direct human ancestor today. Learn the historical syllabus name, but understand the modern correction.'},
{heading:'Australopithecus — early upright walkers',body:'Australopithecus species were early hominins that walked upright, while their brains remained relatively small compared with later members of genus Homo. The famous fossil called Lucy belongs to Australopithecus afarensis. Bipedalism is a major feature in the human lineage, but it appeared before the large brain size associated with modern humans.'},
{heading:'Homo habilis and Homo erectus',body:'Homo habilis is associated with early stone-tool traditions and a larger brain on average than australopiths. Homo erectus had body proportions closer to modern humans and spread beyond Africa. It is associated with more sophisticated tool traditions, and evidence about fire use is often discussed in relation to this species. These groups are part of a branching record, not guaranteed parent-to-child steps in one line.'},
{heading:'Neanderthals and Homo sapiens',body:'Neanderthals were close human relatives who lived in parts of Eurasia. They were not simply a stage every modern human passed through. Neanderthals and Homo sapiens overlapped and interbred, so some people today carry a small proportion of Neanderthal ancestry. Homo sapiens originated in Africa and later spread to other parts of the world.'},
{heading:'How to read the evolutionary tree',body:'A branch point represents a common ancestor; branches represent lineages that diverged. Some lineages became extinct, some overlapped in time, and some exchanged genes. The fossil record is incomplete, and new discoveries can change our understanding. For exam answers, know the broad features of the named groups, but avoid presenting human evolution as a simple staircase.'}
],
commonMistake:'Do not say modern humans descended from living apes or that Ramapithecus is a proven direct ancestor. Human evolution is a branching history.',
memoryLine:'Lucy = Australopithecus afarensis; habilis = early tools; erectus = wider dispersal; sapiens = our species, African origin.'
}
,'Cell wall and cell membrane: composition, structure and functions':{
sections:[
{heading:'Start with the two boundaries',body:'A cell membrane and a cell wall are not the same thing. Every cell has a plasma membrane. Some cells also have a wall outside it. The membrane regulates exchange; the wall mainly provides support and protection.',pause:'Which of these two structures is found in every cell?'},
{heading:'Understand the phospholipid bilayer',body:'A phospholipid has a water-attracting head and water-repelling tails. In a watery environment, the heads face outward and the tails turn inward. This creates a bilayer that forms the basic framework of the plasma membrane.'},
{heading:'Why is it called fluid mosaic?',body:'The lipid molecules and many membrane proteins can move within the plane of the membrane, making it fluid. Different proteins are distributed through this lipid background, making a mosaic. Proteins help transport substances, receive signals and anchor the cell.'},
{heading:'Transport across the membrane',body:'Diffusion moves particles down a concentration gradient. Facilitated diffusion uses a channel or carrier but does not directly use ATP. Active transport moves a substance against its electrochemical gradient and requires energy. Osmosis is the net movement of water across a selectively permeable membrane.'},
{heading:'Compare cell walls',body:'Plant walls are mainly cellulose, fungal walls contain chitin, and most bacterial walls contain peptidoglycan. These are useful CEE distinctions. A cell wall does not replace the plasma membrane; a plant cell has both.'}
],
commonMistake:'Do not say the cell wall is selectively permeable in the same way as the plasma membrane. Do not say all cell walls are made of cellulose.',
memoryLine:'Membrane = selective gate; wall = support. Plant cellulose, fungal chitin, bacterial peptidoglycan.'
}
,'Avogadro’s law and mole concept':{
sections:[
{heading:'Why chemists invented the mole',body:'Atoms and molecules are too small to count individually in ordinary laboratory work. The mole is a counting unit, just as a dozen means twelve. One mole always contains 6.02214076 × 10²³ specified particles.'},
{heading:'Connect mass to moles',body:'Use n = m/M. Here n is the amount in moles, m is the mass in grams and M is molar mass in grams per mole. For water, M is approximately 18 g mol⁻¹. A sample of 36 g therefore contains 36/18 = 2 mol.' ,example:'If 9 g of water is given, n = 9/18 = 0.5 mol.'},
{heading:'Connect moles to particles',body:'Use N = nNₐ. If there are 2 mol of molecules, there are 2 × 6.022 × 10²³ molecules. Read the wording carefully: a molecule of O₂ contains two oxygen atoms, so the number of atoms is double the number of molecules.'},
{heading:'Understand Avogadro’s law',body:'Equal volumes of gases at the same temperature and pressure contain equal numbers of molecules. This means gas volume is directly proportional to amount of gas when temperature and pressure are held constant. In calculations, use the molar volume or reference conditions specified in the question.'},
{heading:'A reliable exam method',body:'Write the entity first (atoms, molecules or ions), write the known mass or volume with units, choose the correct relationship, and check whether the question asks for molecules or individual atoms.'}
],
commonMistake:'Do not multiply by two unless the question asks for atoms in a diatomic molecule such as O₂. Molecules and atoms are different counting units.',
memoryLine:'Mass → moles: divide by molar mass. Moles → particles: multiply by Avogadro constant.'
}
,'Newton’s laws and equilibrium':{
sections:[
{heading:'First ask: what object are we analysing?',body:'Newton’s laws become much easier when you isolate one object. Draw a free-body diagram and include only the external forces acting on that object. Never place the force it exerts on another object on its own diagram.'},
{heading:'First law — inertia',body:'If the net external force is zero, velocity does not change. An object at rest remains at rest, and a moving object continues with constant velocity in a straight line. Inertia is resistance to a change in motion.'},
{heading:'Second law — the force equation',body:'The net force equals the rate of change of momentum. For constant mass, ΣF = ma. Add forces as vectors. If the net force points right, acceleration points right, even if the object is currently moving left.' ,example:'A 2 kg object has a net force of 6 N to the right. Its acceleration is a = F/m = 6/2 = 3 m s⁻² to the right.'},
{heading:'Third law — paired interactions',body:'Forces always occur in interactions. If your hand pushes a wall, the wall pushes your hand with equal magnitude in the opposite direction. These forces act on different objects, which is why they do not cancel on one free-body diagram.'},
{heading:'Equilibrium — balance of force and torque',body:'Translational equilibrium requires the vector sum of forces to be zero. In two dimensions, horizontal and vertical components each sum to zero. A rigid body also needs zero net torque to be in rotational equilibrium.'}
],
commonMistake:'An object moving at constant velocity has zero net force, not necessarily zero forces. Several forces may act and balance one another.',
memoryLine:'First: inertia. Second: ΣF = ma. Third: equal-opposite forces on different bodies. Equilibrium: ΣF = 0 and Στ = 0.'
}
,'Number series and missing terms':{
sections:[
{heading:'Start with the gaps',body:'Subtract each term from the next. If the same difference repeats, you have an arithmetic pattern. Example: 5, 8, 11, 14 has a constant difference of +3.'},
{heading:'If gaps change, inspect the gaps again',body:'Calculate second differences. In 1, 4, 9, 16, the first differences are 3, 5, 7 and the second differences are 2, 2. This reveals a square-number pattern.'},
{heading:'Try multiplication and division',body:'If differences are not useful, compare ratios. In 3, 6, 12, 24, every term is multiplied by 2. Also check alternating operations such as ×2, +1, ×2, +1.'},
{heading:'Recognise common number families',body:'Squares, cubes, primes, triangular numbers and Fibonacci-type sequences appear frequently. Memorise a short list of squares and cubes, but always verify the pattern against the terms shown.'},
{heading:'Use a disciplined final check',body:'Write the operation between every pair and test it across the entire sequence. For 2, 6, 12, 20, 30, the gaps are +4, +6, +8, +10, so the next gap is +12 and the next term is 42.',pause:'Why is checking every gap safer than guessing from the final two terms?'}
],
commonMistake:'Do not assume every series uses a constant difference. If the gaps change, check second differences, ratios, alternating patterns and familiar sequences.',
memoryLine:'Differences → second differences → ratios → alternating rules → familiar number families.'
},
'Prokaryotic and eukaryotic cells':{
sections:[
{heading:'Start with the nucleus',body:'The defining distinction is whether the cell has a membrane-bound nucleus. Prokaryotic DNA occupies a nucleoid region. Eukaryotic chromosomes are enclosed within a nuclear envelope.'},
{heading:'Compare internal organisation',body:'Prokaryotes lack membrane-bound organelles such as mitochondria and Golgi bodies. Eukaryotic cells have specialised membrane-bound compartments that separate and coordinate cell processes.'},
{heading:'Notice what both share',body:'Both cell types have a plasma membrane, cytoplasm, DNA and ribosomes. A prokaryote is not a cell without genetic material; its DNA is simply not enclosed in a nucleus.',pause:'Which four features are shared by both cell types?'},
{heading:'Use examples carefully',body:'Bacteria and archaea are prokaryotes. Animals, plants, fungi and protists are eukaryotes. Plant cells also have a cellulose-rich cell wall and chloroplasts in photosynthetic tissues.'}
],
commonMistake:'Do not write that prokaryotes have no DNA or no ribosomes. They have both, but their organisation differs from eukaryotic cells.',
memoryLine:'Prokaryote: nucleoid, no membrane-bound organelles. Eukaryote: nucleus and membrane-bound organelles.'
},
'Cell theory':{
sections:[
{heading:'The first principle: organisms are cellular',body:'All living organisms consist of one or more cells. Bacteria are single-celled; humans are multicellular.'},
{heading:'The second principle: the cell is the basic unit',body:'Cells are the basic structural units from which organisms are built and the functional units in which essential life processes occur.'},
{heading:'The third principle: cells come from cells',body:'New cells arise from pre-existing cells through cell division. This principle connects cell theory with growth, repair and reproduction.'},
{heading:'Connect the scientists',body:'Schleiden studied plants, Schwann extended cell theory to animals, and Virchow emphasised that cells arise from existing cells. Hooke coined the term cell after observing cork; Leeuwenhoek observed living microscopic organisms.'}
],
commonMistake:'Do not confuse Hooke’s observation of dead cork compartments with the later development of the full cell theory.',
memoryLine:'Schleiden—plants; Schwann—animals; Virchow—cells from cells; Hooke—coined “cell”.'
},
'DNA and RNA: composition, structure and functions':{
sections:[
{heading:'Build a nucleotide',body:'Every nucleotide contains a pentose sugar, a phosphate group and a nitrogenous base. DNA uses deoxyribose and thymine; RNA uses ribose and uracil.'},
{heading:'Understand DNA pairing',body:'DNA has two antiparallel strands. Adenine pairs with thymine through two hydrogen bonds, while guanine pairs with cytosine through three. The two strands are complementary.'},
{heading:'Compare RNA types',body:'mRNA carries the coding message, tRNA brings amino acids to the ribosome, and rRNA is a structural and catalytic component of ribosomes.'},
{heading:'Connect the central dogma',body:'Transcription uses DNA information to produce RNA. Translation uses mRNA codons to guide amino-acid assembly into a polypeptide.'}
],
commonMistake:'Do not swap thymine and uracil: DNA usually contains thymine; RNA usually contains uracil. Do not confuse mRNA, tRNA and rRNA roles.',
memoryLine:'DNA: deoxyribose + thymine. RNA: ribose + uracil. mRNA message, tRNA transfer, rRNA ribosome.'
},
'Mendelian genetics: terminology and laws of inheritance':{
sections:[
{heading:'Learn the vocabulary first',body:'A gene is a hereditary unit; alleles are alternative forms of a gene. Genotype is the allele combination, while phenotype is the observable expression of traits.'},
{heading:'Separate dominant and recessive',body:'Under complete dominance, a dominant allele determines the heterozygote phenotype. Recessive phenotype appears in a homozygous recessive individual. Dominant does not mean common or advantageous.'},
{heading:'Apply segregation to a cross',body:'An Aa individual forms gametes carrying A or a. In Aa × Aa, the four equally likely combinations are AA, Aa, Aa and aa. This gives a 1:2:1 genotype ratio and a 3:1 phenotype ratio under complete dominance.',example:'Use a 2 × 2 Punnett square and write the gametes along the top and side before combining alleles.'},
{heading:'Know when independent assortment applies',body:'Genes on different chromosomes generally assort independently. Closely linked genes on the same chromosome may be inherited together more often, so classic dihybrid ratios may not apply.'}
],
commonMistake:'Do not mix up genotype and phenotype ratios, and do not assume all genes assort independently regardless of linkage.',
memoryLine:'Aa × Aa → genotype 1:2:1; phenotype 3:1 under complete dominance.'
},
'Photosynthesis: significance and photosynthetic pigments':{
sections:[
{heading:'Locate the process',body:'In plants, photosynthesis mainly takes place in chloroplasts. The light-dependent reactions occur in thylakoid membranes, while the Calvin–Benson cycle occurs in the stroma.'},
{heading:'Capture light energy',body:'Chlorophyll a is the primary reaction-centre pigment. Chlorophyll b and carotenoids are accessory pigments that broaden the range of light absorbed. Carotenoids also help protect the photosynthetic apparatus.'},
{heading:'Make ATP and NADPH',body:'Light excites electrons in photosystems II and I. Water is split at photosystem II, releasing oxygen. Electron transport establishes a proton gradient that drives ATP synthesis, and electrons ultimately help reduce NADP⁺ to NADPH.'},
{heading:'Fix carbon dioxide',body:'The Calvin–Benson cycle uses ATP and NADPH to fix carbon dioxide and produce triose phosphate. The products can be used to make carbohydrates and other organic molecules.'}
],
commonMistake:'Do not say oxygen comes from carbon dioxide. In oxygenic photosynthesis, the released oxygen comes from water split during the light reactions.',
memoryLine:'Thylakoid: light reactions → ATP + NADPH + O₂. Stroma: Calvin cycle fixes CO₂.'
},
'Chemical equilibrium, law of mass action, Kc and Kp':{
sections:[
{heading:'Equilibrium is dynamic',body:'Forward and reverse reactions continue at equal rates. The concentrations remain constant, but they are not necessarily equal to one another.'},
{heading:'Build the Kc expression',body:'For aA + bB ⇌ cC + dD, place product concentrations over reactant concentrations and use the coefficients as powers. Use equilibrium concentrations, and omit pure solids and pure liquids.'},
{heading:'Understand Kp and Kc',body:'Kp uses partial pressures for gaseous species. For ideal gases, Kp = Kc(RT)^Δn, where Δn is gaseous product coefficients minus gaseous reactant coefficients.'},
{heading:'Apply Le Chatelier’s principle',body:'A system responds to a disturbance in a way that tends to oppose it. Added reactant generally favours products; higher pressure favours the side with fewer gas molecules. Temperature changes K, while a catalyst does not change K.'}
],
commonMistake:'Do not claim that a catalyst shifts equilibrium or changes K. It speeds up both directions and reduces the time needed to reach equilibrium.',
memoryLine:'Equilibrium: equal rates. K: products over reactants. Temperature changes K; catalyst does not.'
}



// Zoology topic guides: each topic is presented as a short, conversational
// classroom sequence with its own CEE check question and revision cues.
type ZoologyGuideSeed = {
  hook:string;
  steps:{heading:string;body:string;example?:string;pause?:string}[];
  check:string; options:string[]; answer:number; why:string;
  trap:string; memory:string;
};
const zoologyGuideSeeds:Record<string,ZoologyGuideSeed>={
'General characteristics of animal groups':{
hook:'Before memorising animal phyla, look for the body-plan clues that help us recognise each group.',
steps:[
{heading:'Start with the basic body plan',body:'Animals are multicellular, eukaryotic and heterotrophic. Their cells do not have cell walls, and most animals can move at least during one stage of life.'},
{heading:'Compare symmetry and body layers',body:'Body symmetry may be asymmetrical, radial or bilateral. Animals may be diploblastic, with two embryonic germ layers, or triploblastic, with three. Bilateral animals often show cephalisation: concentration of sense organs and nervous tissue toward the head.'},
{heading:'Look for the body cavity',body:'Acoelomates lack a body cavity between the gut and body wall; pseudocoelomates have a cavity not fully lined by mesoderm; coelomates have a true coelom lined by mesoderm. Segmentation and the type of skeleton are also useful clues.'}
],
check:'Which body cavity is completely lined by mesoderm?',
options:['Acoelom','Pseudocoelom','True coelom','Gastrovascular cavity'],answer:2,why:'A true coelom is fully lined by mesoderm-derived peritoneum.',
trap:'Do not identify a phylum using only one feature. Classification uses a combination of symmetry, germ layers, body cavity, segmentation and other characters.',
memory:'Animal classification clues: symmetry → germ layers → body cavity → segmentation → major organ systems.'
},
'Classification from Protozoa to Chordata':{
hook:'Let us travel through the animal kingdom from simple body organisation to animals with a backbone.',
steps:[
{heading:'Invertebrate groups',body:'Traditional school classification begins with protozoans, followed by groups such as Porifera, Cnidaria, Platyhelminthes, Nematoda, Annelida, Arthropoda, Mollusca and Echinodermata. Each group has a distinctive body plan.'},
{heading:'Notice the major transitions',body:'Porifera have pores and a canal system; cnidarians have stinging cells and radial symmetry; flatworms are dorsoventrally flattened; annelids are segmented; arthropods have jointed appendages and an exoskeleton; molluscs typically have a muscular foot and mantle.'},
{heading:'Meet the chordates',body:'Chordates possess a notochord, dorsal hollow nerve cord, pharyngeal slits and a post-anal tail at least during some stage. Vertebrates are chordates in which the vertebral column develops around or replaces the notochord.'}
],
check:'Which feature is a defining chordate character at some stage of development?',
options:['Jointed appendages','Notochord','Cnidocytes','Water vascular system'],answer:1,why:'The notochord is one of the defining chordate features.',
trap:'Not all chordates are vertebrates. Urochordates and cephalochordates are chordates without a vertebral column.',
memory:'Chordate checklist: notochord, dorsal hollow nerve cord, pharyngeal slits, post-anal tail.'
},
'Diagnostic features used in animal classification':{
hook:'A diagnostic feature is a character that helps you distinguish one animal group from another.',
steps:[
{heading:'Use structural clues',body:'Check body symmetry, number of germ layers, segmentation, appendages, skeleton and body cavity. For example, jointed appendages strongly point toward Arthropoda.'},
{heading:'Use specialised structures',body:'Cnidarians possess cnidocytes; echinoderms have a water vascular system; molluscs usually have a mantle; annelids show metameric segmentation; chordates have a notochord at some developmental stage.'},
{heading:'Combine clues rather than guessing',body:'A single animal may share a general feature with several groups. Classification becomes reliable when several diagnostic characters agree.'}
],
check:'The water vascular system is characteristic of:',
options:['Mollusca','Annelida','Echinodermata','Arthropoda'],answer:2,why:'The water vascular system is a distinctive feature of echinoderms such as starfish.',
trap:'Do not confuse an exoskeleton (common in arthropods) with the water vascular system (echinoderms).',
memory:'Cnidocytes—Cnidaria; jointed legs—Arthropoda; mantle—Mollusca; water vascular system—Echinodermata.'
},
'Epithelial tissue: structure, location and function':{
hook:'Epithelial tissue is the body covering and lining. Its structure changes according to the job it performs.',
steps:[
{heading:'Why are epithelial cells packed tightly?',body:'Epithelial cells form continuous sheets with very little extracellular matrix. They rest on a basement membrane and are usually avascular, receiving nutrients by diffusion from underlying tissues.'},
{heading:'Match shape and layers to function',body:'Squamous cells are thin for diffusion; cuboidal cells often perform secretion and absorption; columnar cells commonly absorb or secrete. Simple epithelium has one layer, while stratified epithelium has several layers for protection.'},
{heading:'Recognise special forms',body:'Ciliated epithelium moves material along a surface, such as mucus in parts of the respiratory tract. Glandular epithelium is specialised for secretion. Transitional epithelium stretches in the urinary bladder.'}
],
check:'Which epithelium is best suited for rapid diffusion in the alveoli?',
options:['Stratified squamous','Simple squamous','Simple cuboidal','Transitional'],answer:1,why:'A single thin layer of squamous cells provides a short diffusion distance.',
trap:'Do not mix up simple and stratified: simple means one cell layer; stratified means multiple layers.',
memory:'Squamous—thin exchange; cuboidal—secretion/absorption; columnar—absorption/secretion; stratified—protection.'
},
'Connective tissue: structure, location and function':{
hook:'Connective tissue is the body’s support and transport network. Unlike epithelium, it usually has abundant extracellular matrix.',
steps:[
{heading:'Understand the matrix',body:'Connective tissue contains cells scattered in an extracellular matrix made of ground substance and fibres. Collagen provides tensile strength, elastic fibres allow stretch, and reticular fibres form delicate supporting networks.'},
{heading:'Compare the main types',body:'Loose connective tissue fills spaces and supports organs. Dense connective tissue forms tendons and ligaments. Adipose stores energy and insulates; cartilage provides flexible support; bone provides rigid support and mineral storage.'},
{heading:'Why is blood included?',body:'Blood is a fluid connective tissue. Its matrix is plasma, and its formed elements include red blood cells, white blood cells and platelets. It transports gases, nutrients, wastes and immune components.'}
],
check:'Which connective tissue connects muscle to bone?',
options:['Ligament','Tendon','Cartilage','Adipose tissue'],answer:1,why:'Tendons connect muscle to bone; ligaments connect bone to bone.',
trap:'Tendon and ligament are often swapped in MCQs: tendon = muscle to bone; ligament = bone to bone.',
memory:'Connective tissue = cells + matrix. Tendon joins muscle/bone; ligament joins bone/bone.'
},
'Muscular tissue: types, structure and function':{
hook:'Muscle tissue converts chemical energy into force. The three types differ in appearance, control and location.',
steps:[
{heading:'Skeletal muscle',body:'Skeletal muscle fibres are long, cylindrical, striated and usually multinucleate. They are generally under voluntary control and attach to bones to produce movement and maintain posture.'},
{heading:'Cardiac muscle',body:'Cardiac muscle is striated but involuntary. Its branched cells usually have one central nucleus and connect through intercalated discs, helping the heart contract in a coordinated way.'},
{heading:'Smooth muscle',body:'Smooth muscle cells are spindle-shaped, non-striated and involuntary. They occur in walls of hollow organs such as the intestine, blood vessels and urinary bladder.'}
],
check:'Which muscle tissue contains intercalated discs?',
options:['Skeletal','Smooth','Cardiac','Tendon'],answer:2,why:'Intercalated discs connect cardiac muscle cells and support coordinated contraction.',
trap:'Striated does not automatically mean voluntary: cardiac muscle is striated but involuntary.',
memory:'Skeletal—striated voluntary; cardiac—striated involuntary with discs; smooth—non-striated involuntary.'
},
'Nervous tissue: structure, location and function':{
hook:'Nervous tissue is the body’s rapid communication system. It receives information, processes it and sends signals.',
steps:[
{heading:'Meet the neuron',body:'A neuron has a cell body containing the nucleus, dendrites that receive signals, and an axon that carries impulses away. Many axons are covered by myelin, which helps electrical signals travel faster.'},
{heading:'Understand the supporting cells',body:'Neuroglia support, nourish, protect and maintain the environment around neurons. They do not simply act as spare neurons; they perform essential support functions.'},
{heading:'Follow the direction of a signal',body:'A typical pathway is dendrite → cell body → axon → axon terminal. At a chemical synapse, neurotransmitters cross the synaptic cleft and bind receptors on the next cell.'}
],
check:'Which part of a neuron usually carries impulses away from the cell body?',
options:['Dendrite','Axon','Nucleus','Synaptic cleft'],answer:1,why:'The axon conducts impulses away from the cell body toward its terminals.',
trap:'Dendrites generally receive input; the axon carries output away from the cell body.',
memory:'Dendrites receive → cell body integrates → axon sends.'
},
'Plasmodium: habitat and structure':{
hook:'Plasmodium is a protozoan parasite that causes malaria. To understand the disease, first identify where it lives and how it is organised.',
steps:[
{heading:'Where is it found?',body:'Plasmodium is an intracellular parasite. In humans, it first develops in liver cells and then infects red blood cells. The female Anopheles mosquito is the vector and the definitive host, where sexual reproduction occurs.'},
{heading:'Recognise the parasite',body:'Plasmodium is a unicellular eukaryote with a complex life cycle. Important forms include the sporozoite, merozoite, ring-form trophozoite, schizont and gametocytes.'},
{heading:'Connect structure to disease',body:'Merozoites invade red blood cells and multiply. Rupture of infected cells releases parasites and inflammatory substances, contributing to recurring fever episodes and anaemia.'}
],
check:'Which mosquito transmits human malaria?',
options:['Male Anopheles','Female Anopheles','Female Aedes','Male Culex'],answer:1,why:'Female Anopheles mosquitoes take blood meals and transmit Plasmodium.',
trap:'The mosquito is the definitive host because sexual reproduction occurs in it; humans are the intermediate host.',
memory:'Malaria: Plasmodium; vector = female Anopheles; sexual phase = mosquito.'
},
'Plasmodium life cycle and types of malaria':{
hook:'The malaria life cycle alternates between a human and a female Anopheles mosquito. Follow the stages in order.',
steps:[
{heading:'The mosquito introduces sporozoites',body:'During a bite, an infected female Anopheles can inject sporozoites into a human. They travel to the liver and enter hepatocytes.'},
{heading:'Liver stage then red-cell stage',body:'In liver cells, parasites multiply and release merozoites. These enter red blood cells and pass through ring, trophozoite and schizont stages. Red-cell rupture releases more merozoites and contributes to fever.'},
{heading:'The cycle returns to the mosquito',body:'Some parasites become male and female gametocytes. Another mosquito ingests them; fertilisation and further development occur in the mosquito, eventually producing sporozoites that reach its salivary glands.'}
],
check:'Which Plasmodium stage is taken up by a mosquito from an infected human?',
options:['Sporozoite','Gametocyte','Merozoite','Liver schizont'],answer:1,why:'The mosquito ingests gametocytes from the blood; sexual reproduction then occurs in the mosquito.',
trap:'Sporozoites infect humans; gametocytes are ingested by mosquitoes.',
memory:'Human bite: sporozoite. Mosquito blood meal: gametocytes.'
},
'Earthworm (Pheretima): morphology':{
hook:'Pheretima is a segmented annelid. Its external body features are useful identification clues in practical and CEE questions.',
steps:[
{heading:'Look at the body plan',body:'The earthworm has an elongated, cylindrical, bilaterally symmetrical and metamerically segmented body. A moist skin helps cutaneous respiration, so the animal must remain in a suitably moist environment.'},
{heading:'Find the important external landmarks',body:'The clitellum is a thick glandular band involved in cocoon formation. The mouth is anterior and the anus is posterior. Tiny setae on most segments help grip the soil during movement.'},
{heading:'Understand movement',body:'Circular muscles lengthen and thin body segments; longitudinal muscles shorten and thicken them. Setae anchor parts of the body while waves of contraction move the worm forward.'}
],
check:'Which structure helps in cocoon formation in earthworm?',
options:['Clitellum','Typhlosole','Nephridium','Setae'],answer:0,why:'The clitellum secretes material involved in forming the cocoon.',
trap:'Setae help in locomotion; the clitellum is reproductive and forms the cocoon.',
memory:'Earthworm: segmented body, moist skin, setae for grip, clitellum for cocoon.'
},
'Earthworm: body systems and physiology':{
hook:'The earthworm is a useful model for studying how simple organ systems work together.',
steps:[
{heading:'Digestion and circulation',body:'Food passes through the mouth, buccal cavity, pharynx, oesophagus, crop, gizzard and intestine. The crop stores food; the muscular gizzard grinds it. A closed circulatory system distributes materials.'},
{heading:'Respiration and excretion',body:'There are no specialised lungs. Oxygen and carbon dioxide diffuse across the moist body surface. Nephridia are excretory organs that help remove nitrogenous wastes and regulate water and salts.'},
{heading:'Nervous and reproductive systems',body:'A cerebral ganglion and ventral nerve cord coordinate responses. Earthworms are hermaphrodites, but cross-fertilisation generally occurs; the clitellum helps form a cocoon.'}
],
check:'Which organ grinds food in an earthworm?',
options:['Crop','Gizzard','Intestine','Pharynx'],answer:1,why:'The muscular gizzard mechanically grinds food.',
trap:'Crop stores food; gizzard grinds food. They have different functions.',
memory:'Crop = storage; gizzard = grinding; nephridia = excretion; moist skin = gas exchange.'
},
'Earthworm: economic importance':{
hook:'Earthworms are more than soil animals. Their activities improve soil structure and support agriculture.',
steps:[
{heading:'They engineer the soil',body:'Burrowing loosens and aerates soil, improves water infiltration and helps roots grow. Their movement mixes organic matter through soil layers.'},
{heading:'They recycle nutrients',body:'Earthworms feed on decomposing organic material. Their casts contain processed organic matter and nutrients that can improve soil fertility.'},
{heading:'Vermicomposting',body:'In vermicomposting, selected earthworms help convert biodegradable organic waste into nutrient-rich compost. Moisture, aeration, suitable temperature and non-toxic feed material are important.'}
],
check:'The conversion of organic waste into compost using earthworms is called:',
options:['Biomagnification','Vermicomposting','Pasteurisation','Nitrification'],answer:1,why:'Vermicomposting uses earthworms to process biodegradable organic waste.',
trap:'Earthworms improve soil physically and biologically; do not describe them as plant parasites.',
memory:'Earthworms: aerate soil, mix organic matter, recycle nutrients, support vermicomposting.'
},
'Frog (Rana): morphology':{
hook:'A frog is an amphibian adapted for life in water and on land. Its external features reveal both lifestyles.',
steps:[
{heading:'Identify the body regions',body:'The body is divided into head and trunk, with no distinct neck or tail in the adult. The skin is thin, moist and glandular, supporting cutaneous respiration.'},
{heading:'Notice the limbs and senses',body:'The forelimbs are shorter and typically have four digits; the powerful hindlimbs have five webbed digits for jumping and swimming. Eyes and external nares are prominent, and a tympanum detects sound vibrations.'},
{heading:'Understand colour and protection',body:'Dorsal colour often helps camouflage the frog, while the ventral surface is generally lighter. The moist skin is delicate and must not dry out.'}
],
check:'Which feature helps a frog swim efficiently?',
options:['Webbed hind feet','Dry scales','Jointed antennae','Shell'],answer:0,why:'Webbing between the hind toes increases the surface area for pushing against water.',
trap:'Frogs are amphibians with moist skin, not reptiles with dry keratinised scales.',
memory:'Frog: moist skin, four-digit forelimb, five-digit webbed hindlimb, tympanum.'
},
'Frog: body systems and physiology':{
hook:'A frog coordinates breathing, circulation, digestion and movement across aquatic and terrestrial environments.',
steps:[
{heading:'Breathing in more than one way',body:'Adult frogs can exchange gases through the skin, the buccopharyngeal lining and the lungs. The relative contribution of each route depends on activity and environmental conditions.'},
{heading:'A three-chambered heart',body:'The adult frog heart has two atria and one ventricle. It has double circulation, but oxygen-rich and oxygen-poor blood can mix to some extent in the single ventricle.'},
{heading:'Digestion, excretion and reproduction',body:'Food passes through the alimentary canal, with the stomach and intestine digesting and absorbing nutrients. Adult frogs generally excrete nitrogenous waste mainly as urea on land. Fertilisation is usually external and eggs are laid in water.'}
],
check:'How many chambers are present in an adult frog heart?',
options:['Two','Three','Four','Five'],answer:1,why:'The adult frog heart has two atria and one ventricle.',
trap:'Do not confuse a frog’s three-chambered heart with the four-chambered heart of birds and mammals.',
memory:'Frog heart = 2 atria + 1 ventricle; respiration = skin + buccopharyngeal lining + lungs.'
},
'Digestive system: alimentary canal and digestive glands':{
hook:'The digestive system is a processing line: food is taken in, broken down, absorbed and the undigested residue is removed.',
steps:[
{heading:'Trace the alimentary canal',body:'Food travels through mouth, pharynx, oesophagus, stomach, small intestine, large intestine, rectum and anus. Each region has a specialised role in mechanical or chemical digestion, absorption or elimination.'},
{heading:'Meet the accessory glands',body:'Salivary glands release saliva; the liver produces bile; the gallbladder stores and concentrates bile; and the pancreas releases digestive enzymes and bicarbonate into the small intestine.'},
{heading:'Where does most absorption happen?',body:'The small intestine has folds, villi and microvilli that greatly increase surface area. Most nutrient absorption occurs here, while the large intestine mainly absorbs water and electrolytes and houses gut microbes.'}
],
check:'Which organ produces bile?',
options:['Gallbladder','Liver','Pancreas','Stomach'],answer:1,why:'The liver produces bile; the gallbladder stores and concentrates it.',
trap:'The gallbladder stores bile but does not produce it.',
memory:'Liver makes bile; gallbladder stores it; pancreas supplies enzymes and bicarbonate.'
},
'Physiology of digestion':{
hook:'Digestion turns large food molecules into small absorbable units. Follow what happens to each nutrient.',
steps:[
{heading:'Carbohydrates and proteins',body:'Salivary amylase begins starch digestion in the mouth. Pancreatic amylase and brush-border enzymes continue it in the small intestine. Protein digestion begins mainly in the stomach with pepsin and continues with pancreatic and intestinal peptidases.'},
{heading:'Fats need help from bile',body:'Bile salts emulsify large fat globules into smaller droplets, increasing the surface area for pancreatic lipase. Lipid digestion products are absorbed by intestinal cells and packaged for transport, largely through lymph as chylomicrons.'},
{heading:'Absorption completes the process',body:'Glucose and amino acids enter blood capillaries in intestinal villi and travel through the hepatic portal circulation to the liver. Most long-chain lipids enter lacteals before reaching the bloodstream.'}
],
check:'Which enzyme mainly digests fats in the small intestine?',
options:['Pepsin','Pancreatic lipase','Salivary amylase','Maltase'],answer:1,why:'Pancreatic lipase breaks triglycerides into smaller lipid products.',
trap:'Bile emulsifies fats but is not an enzyme and does not chemically digest them.',
memory:'Amylase—starch; pepsin—protein; lipase—fat; bile—emulsification.'
},
'Respiratory organs and mechanics of breathing':{
hook:'Breathing moves air; respiration at the cellular level releases energy. First, understand the route air follows.',
steps:[
{heading:'Follow the air pathway',body:'Air passes through the nose, pharynx, larynx, trachea, bronchi, bronchioles and finally the alveoli. The conducting passages warm, humidify and filter air; alveoli are the main gas-exchange surfaces.'},
{heading:'Inspiration',body:'During quiet inspiration, the diaphragm contracts and flattens, while external intercostal muscles lift the ribs. Thoracic volume increases, pressure inside the lungs falls below atmospheric pressure, and air flows inward.'},
{heading:'Expiration',body:'During quiet expiration, the diaphragm and external intercostals relax. Elastic recoil reduces thoracic volume, raises alveolar pressure and moves air outward. Forced expiration recruits additional muscles.'}
],
check:'During quiet inspiration, what happens to thoracic volume?',
options:['It decreases','It increases','It remains unchanged','It becomes zero'],answer:1,why:'Diaphragm contraction expands the thoracic cavity, allowing air to enter.',
trap:'Air flows from higher pressure to lower pressure. Do not say the lungs actively pull air in without a pressure difference.',
memory:'Inspiration: volume up, pressure down, air in. Quiet expiration: recoil, pressure up, air out.'
},
'Gas exchange, transport and regulation of respiration':{
hook:'The lungs exchange gases, blood transports them, and the nervous system adjusts breathing to meet the body’s needs.',
steps:[
{heading:'Exchange at the alveoli',body:'Oxygen diffuses from alveolar air into pulmonary capillary blood because its partial pressure is higher in the alveoli. Carbon dioxide diffuses in the opposite direction. Thin walls and a large surface area make exchange efficient.'},
{heading:'Transport oxygen and carbon dioxide',body:'Most oxygen is carried bound to haemoglobin in red blood cells. Most carbon dioxide is transported as bicarbonate ions in plasma, with smaller amounts dissolved or bound to proteins.'},
{heading:'Control the breathing rhythm',body:'Respiratory centres in the brainstem regulate ventilation. Chemoreceptors respond especially to changes in carbon dioxide-related pH, as well as oxygen in certain conditions, adjusting the rate and depth of breathing.'}
],
check:'In what form is most carbon dioxide transported in blood?',
options:['As bicarbonate ions','Bound to oxygen','As solid carbonate','Only dissolved gas'],answer:0,why:'Most carbon dioxide is converted to bicarbonate for transport in plasma.',
trap:'Most oxygen travels bound to haemoglobin; most carbon dioxide travels as bicarbonate.',
memory:'O₂ mostly on haemoglobin; CO₂ mostly as bicarbonate; brainstem controls ventilation.'
},
'Concept of respiratory disorders':{
hook:'Respiratory disorders can affect airways, lung tissue, gas exchange or the control of breathing.',
steps:[
{heading:'Obstructive airway problems',body:'Asthma involves reversible airway narrowing and inflammation, often with bronchial hyper-responsiveness. Chronic obstructive pulmonary disease (COPD) includes persistent airflow limitation, commonly associated with long-term exposure to tobacco smoke or other harmful particles.'},
{heading:'Infections and gas-exchange damage',body:'Pneumonia is infection-related inflammation of lung tissue, which can fill alveoli with fluid or inflammatory material. Tuberculosis can damage lung tissue and is caused by Mycobacterium tuberculosis.'},
{heading:'Think about the mechanism',body:'A disorder may narrow airways, reduce lung elasticity, thicken the diffusion barrier or reduce the available surface area. These changes can make ventilation or oxygen transfer less effective.'}
],
check:'Asthma primarily involves:',
options:['Airway inflammation and narrowing','Loss of kidney filtration','Destruction of red blood cells','Failure of insulin secretion'],answer:0,why:'Asthma causes airway inflammation, bronchoconstriction and variable airflow limitation.',
trap:'Do not treat every respiratory disorder as the same disease: asthma, COPD, pneumonia and tuberculosis have different causes and mechanisms.',
memory:'Asthma—variable airway narrowing; COPD—persistent airflow limitation; pneumonia—inflamed alveoli; TB—bacterial infection.'
},
'Heart, cardiac cycle, cardiac output and heartbeat':{
hook:'The heart is a muscular pump. To understand it, follow one heartbeat as blood enters, chambers contract and valves close.',
steps:[
{heading:'Trace the route of blood',body:'Deoxygenated blood enters the right atrium from the venae cavae, passes to the right ventricle and goes to the lungs through the pulmonary artery. Oxygenated blood returns to the left atrium through pulmonary veins, enters the left ventricle and leaves through the aorta.'},
{heading:'Understand the cardiac cycle',body:'Atrial systole pushes blood into the ventricles. Ventricular systole ejects blood into the pulmonary artery and aorta. During joint diastole, chambers relax and refill. Valves prevent backflow and create the familiar heart sounds when they close.'},
{heading:'Calculate cardiac output',body:'Cardiac output is the volume pumped by one ventricle per minute. It equals heart rate multiplied by stroke volume. If heart rate rises or stroke volume rises, cardiac output generally increases.'}
],
check:'Cardiac output equals:',
options:['Heart rate × stroke volume','Blood pressure × pulse','Stroke volume ÷ heart rate','Respiratory rate × tidal volume'],answer:0,why:'Cardiac output is the amount pumped per beat multiplied by beats per minute.',
trap:'Pulmonary artery carries deoxygenated blood from the right ventricle; pulmonary veins carry oxygenated blood to the left atrium.',
memory:'CO = HR × SV. Right heart → lungs; left heart → body.'
},
'Arterial and venous systems, blood groups and blood pressure':{
hook:'Blood vessels form a transport network. Their structure matches the pressure and direction of blood flow.',
steps:[
{heading:'Arteries versus veins',body:'Arteries carry blood away from the heart and generally have thicker, more elastic walls to withstand higher pressure. Veins return blood to the heart, have thinner walls and often contain valves that help prevent backflow.'},
{heading:'Capillaries exchange materials',body:'Capillaries have very thin walls, allowing exchange of gases, nutrients and wastes between blood and tissues. Arterioles help regulate resistance and distribution of blood flow.'},
{heading:'Blood groups and pressure',body:'The ABO system depends on A and B antigens on red blood cells and corresponding antibodies in plasma. The Rh system commonly refers to the D antigen. Blood pressure is recorded as systolic over diastolic pressure and reflects arterial pressure during ventricular contraction and relaxation.'}
],
check:'Which vessels usually contain valves to help prevent backflow?',
options:['Arteries','Veins','Capillaries','Arterioles'],answer:1,why:'Many veins, especially in the limbs, contain valves to assist return of blood to the heart.',
trap:'Artery means away from the heart, not necessarily oxygenated. The pulmonary artery is the key exception to the usual oxygen rule.',
memory:'Arteries go away; veins return; capillaries exchange. ABO = A/B antigens; Rh = D antigen.'
},
'Concept of cardiovascular disorders':{
hook:'Cardiovascular disorders affect the heart or blood vessels. Their causes often involve pressure, blood flow or damage to vessel walls.',
steps:[
{heading:'Hypertension',body:'Hypertension is persistently elevated arterial blood pressure. Over time it increases the workload on the heart and can damage blood vessels and organs such as the brain, kidneys and eyes.'},
{heading:'Atherosclerosis and coronary disease',body:'Atherosclerosis involves plaque buildup in arterial walls. If coronary arteries are narrowed or blocked, the heart muscle may receive insufficient oxygen, causing angina or a heart attack.'},
{heading:'Understand stroke and prevention concepts',body:'A stroke occurs when blood supply to part of the brain is interrupted by blockage or bleeding. Major modifiable risk factors include smoking, unhealthy diet, inactivity, hypertension and diabetes.'}
],
check:'Atherosclerosis is best described as:',
options:['Plaque buildup in arterial walls','Infection of the heart valves only','Low blood glucose','Failure of the alveoli'],answer:0,why:'Atherosclerosis involves lipid-rich plaque formation in arterial walls.',
trap:'A heart attack affects heart muscle due to reduced coronary blood flow; a stroke affects the brain due to interrupted cerebral blood supply.',
memory:'Hypertension = high pressure; atherosclerosis = arterial plaque; heart attack = coronary blockage; stroke = brain blood supply problem.'
},
'Excretory organs and urine formation':{
hook:'The urinary system removes metabolic wastes while carefully controlling water, salts and blood pH.',
steps:[
{heading:'Meet the urinary organs',body:'The kidneys filter blood and form urine. Urine travels through the ureters to the urinary bladder, where it is stored, and leaves through the urethra.'},
{heading:'The nephron is the working unit',body:'Filtration occurs at the glomerulus into Bowman’s capsule. Selective reabsorption returns useful substances and much of the water to blood. Tubular secretion moves additional substances from blood into the tubule.'},
{heading:'Concentrate and release urine',body:'The loop of Henle and collecting duct help establish and use an osmotic gradient to concentrate urine. Antidiuretic hormone increases water reabsorption in collecting ducts, reducing urine volume.'}
],
check:'Where does ultrafiltration of blood begin?',
options:['Collecting duct','Glomerulus','Ureter','Urinary bladder'],answer:1,why:'Blood is filtered across the glomerular capillaries into Bowman’s capsule.',
trap:'Filtration is not the same as reabsorption: filtration moves fluid into the nephron; reabsorption returns useful substances to blood.',
memory:'Urine formation: filtration → selective reabsorption → tubular secretion.'
},
'Concept of renal disorders':{
hook:'Renal disorders affect filtration, fluid balance, electrolyte control or the kidney’s ability to remove wastes.',
steps:[
{heading:'Kidney stones',body:'Renal calculi are solid deposits that form when substances in urine crystallise. They may cause severe pain or obstruct urine flow, depending on their size and location.'},
{heading:'Nephritis and kidney failure',body:'Nephritis refers to inflammation of kidney structures. Chronic kidney disease involves persistent loss of kidney function; severe failure can allow wastes and excess fluid to accumulate in the body.'},
{heading:'Connect symptoms to kidney function',body:'When filtration and regulation are impaired, blood pressure, fluid volume, electrolytes and acid-base balance may be affected. Urine tests and blood measurements help assess kidney function.'}
],
check:'A major function impaired in kidney failure is:',
options:['Blood filtration and regulation','Bile production','Air conduction','Visual accommodation'],answer:0,why:'Kidneys filter blood and regulate water, electrolytes and acid-base balance.',
trap:'Kidneys do more than make urine: they regulate blood pressure, electrolytes, pH and contribute to red-cell production through erythropoietin.',
memory:'Kidney functions: remove wastes, balance water/salts, regulate pH and blood pressure, produce erythropoietin.'
},
'Central, peripheral and autonomic nervous systems':{
hook:'The nervous system has a control centre and communication pathways. Let us sort the divisions before learning their functions.',
steps:[
{heading:'Central nervous system',body:'The CNS consists of the brain and spinal cord. It receives information, integrates it and coordinates responses. The brain handles complex processing; the spinal cord also carries signals and coordinates many reflexes.'},
{heading:'Peripheral nervous system',body:'The PNS includes nerves and ganglia outside the CNS. Sensory pathways carry information toward the CNS, while motor pathways carry commands to muscles and glands.'},
{heading:'Somatic and autonomic control',body:'The somatic nervous system mainly controls skeletal muscle. The autonomic nervous system regulates smooth muscle, cardiac muscle and glands; it includes sympathetic and parasympathetic divisions with often opposing effects.'}
],
check:'Which division mainly regulates cardiac muscle and smooth muscle?',
options:['Somatic','Autonomic','Central only','Sensory only'],answer:1,why:'The autonomic nervous system regulates involuntary functions of cardiac muscle, smooth muscle and glands.',
trap:'The sympathetic division is not simply “bad” and parasympathetic “good”; they coordinate different physiological states.',
memory:'CNS = brain + spinal cord; PNS = nerves; autonomic = involuntary organ control.'
},
'Nerve impulse':{
hook:'A nerve impulse is an electrical change across a neuron membrane that travels along the axon.',
steps:[
{heading:'Resting membrane potential',body:'At rest, a neuron has a negative interior relative to the outside. Ion gradients and selective membrane permeability maintain this resting potential; the sodium-potassium pump helps maintain the gradients.'},
{heading:'Depolarisation and repolarisation',body:'When threshold is reached, voltage-gated sodium channels open and sodium enters, causing depolarisation. Sodium channels then inactivate and potassium channels open; potassium leaves, helping repolarise the membrane.'},
{heading:'How the signal travels',body:'Local currents bring the next axon segment to threshold. In myelinated axons, action potentials are regenerated at nodes of Ranvier, so the impulse appears to jump from node to node; this is saltatory conduction.'}
],
check:'Which ion mainly enters during the depolarisation phase of a typical neuronal action potential?',
options:['Sodium','Potassium','Calcium only','Chloride only'],answer:0,why:'Voltage-gated sodium channels open and sodium enters during depolarisation.',
trap:'Depolarisation is mainly sodium entry; repolarisation is mainly potassium exit.',
memory:'Na⁺ in = depolarisation; K⁺ out = repolarisation; myelin speeds conduction.'
},
'Sense organs: eye and ear':{
hook:'The eye detects light; the ear detects sound and helps maintain balance. Both convert physical stimuli into nerve signals.',
steps:[
{heading:'How the eye focuses light',body:'Light passes through the cornea, aqueous humour, pupil, lens and vitreous humour before reaching the retina. The iris controls pupil size, while the lens changes shape for accommodation.'},
{heading:'Rods and cones',body:'Rods are highly sensitive in dim light and support monochromatic vision. Cones function best in brighter light and provide colour vision and high visual acuity. The fovea has a high density of cones.'},
{heading:'How the ear works',body:'The pinna collects sound; the tympanic membrane vibrates; ossicles transmit vibrations to the oval window; cochlear hair cells convert mechanical movement into nerve signals. The vestibular apparatus detects head movement and supports balance.'}
],
check:'Which retinal photoreceptors are mainly responsible for colour vision?',
options:['Rods','Cones','Bipolar cells','Ganglion cells'],answer:1,why:'Cones support colour vision and detailed vision in brighter light.',
trap:'Rods are more sensitive in dim light; cones provide colour vision and sharper detail.',
memory:'Rods = dim light; cones = colour/detail. Cochlea = hearing; vestibular apparatus = balance.'
},
'Endocrine glands, hormones and related disorders':{
hook:'The endocrine system sends chemical messages through blood. A hormone acts only on cells that have suitable receptors.',
steps:[
{heading:'Compare endocrine and exocrine glands',body:'Endocrine glands are ductless and release hormones into interstitial fluid and blood. Exocrine glands release products through ducts onto surfaces or into cavities.'},
{heading:'Know the major hormone sources',body:'The pituitary coordinates several endocrine functions; thyroid hormones influence metabolism; parathyroid hormone regulates calcium; pancreatic insulin and glucagon regulate blood glucose; adrenal hormones support stress responses and salt balance.'},
{heading:'Link hormone imbalance to disorders',body:'Insufficient insulin or reduced insulin action contributes to diabetes mellitus. Excess thyroid hormone can cause hyperthyroidism, while deficiency can cause hypothyroidism. Excess growth hormone in adults can cause acromegaly.'}
],
check:'Which hormone lowers blood glucose by promoting uptake and storage?',
options:['Glucagon','Insulin','Adrenaline','Thyroxine'],answer:1,why:'Insulin lowers blood glucose by promoting uptake and storage of nutrients.',
trap:'Insulin lowers blood glucose; glucagon raises it. They have opposing roles in glucose regulation.',
memory:'Insulin ↓ glucose; glucagon ↑ glucose; thyroxine regulates metabolic rate; PTH ↑ blood calcium.'
},
'Reproductive organs and gametogenesis':{
hook:'The reproductive system produces gametes and supports fertilisation. Gametogenesis uses meiosis to reduce chromosome number.',
steps:[
{heading:'Male reproductive pathway',body:'Testes produce sperm in seminiferous tubules. Sperm mature in the epididymis, travel through the vas deferens and enter the urethra. Accessory glands add fluids that form semen.'},
{heading:'Female reproductive organs',body:'Ovaries produce ova and hormones. The oviduct transports the ovum and is the usual site of fertilisation. The uterus supports embryo implantation and development; the vagina receives sperm and serves as the birth canal.'},
{heading:'Compare spermatogenesis and oogenesis',body:'Spermatogenesis produces four functional haploid sperm from one primary spermatocyte. Oogenesis typically produces one large functional ovum and polar bodies because cytoplasm is divided unequally.'}
],
check:'Where does fertilisation usually occur in humans?',
options:['Uterus','Oviduct (fallopian tube)','Vagina','Ovary surface'],answer:1,why:'Fertilisation usually occurs in the ampullary region of the oviduct.',
trap:'The ovary releases the secondary oocyte; fertilisation usually occurs in the oviduct, not in the uterus.',
memory:'Testis makes sperm; ovary makes ova; fertilisation usually occurs in the oviduct.'
},
'Ovarian cycle and menstrual cycle':{
hook:'The ovarian and uterine cycles are coordinated by hormones. Track the changes from one menstrual period to the next.',
steps:[
{heading:'Follicular phase and menstruation',body:'At the start of the cycle, FSH supports development of ovarian follicles. Oestrogen from developing follicles helps rebuild the uterine endometrium after menstruation.'},
{heading:'Ovulation',body:'A surge in luteinising hormone triggers ovulation, the release of a secondary oocyte from the dominant follicle. In a typical 28-day cycle this is often near day 14, but actual timing varies.'},
{heading:'Luteal and secretory phase',body:'After ovulation, the corpus luteum secretes progesterone and some oestrogen. Progesterone maintains a secretory endometrium. If pregnancy does not occur, the corpus luteum regresses, hormone levels fall and menstruation begins.'}
],
check:'Which hormone surge triggers ovulation?',
options:['FSH','LH','Progesterone','Prolactin'],answer:1,why:'A surge in luteinising hormone triggers ovulation.',
trap:'Day 14 is an approximate example for a 28-day cycle, not a fixed date for every person.',
memory:'FSH grows follicles; oestrogen rebuilds endometrium; LH surge = ovulation; progesterone maintains it.'
},
'Typhoid':{
hook:'Typhoid is a systemic bacterial infection spread mainly through contaminated food and water.',
steps:[
{heading:'Identify the causative organism',body:'Typhoid fever is caused by Salmonella enterica serovar Typhi, a bacterium adapted to humans. It spreads by the faecal–oral route when food or water is contaminated.'},
{heading:'Understand the disease pattern',body:'The infection can cause prolonged fever, headache, weakness and abdominal symptoms. Some people become chronic carriers, allowing the organism to spread even when they feel well.'},
{heading:'Prevention is the key public-health idea',body:'Safe drinking water, sanitation, handwashing, food hygiene and vaccination reduce risk. Antibiotic treatment is selected by clinicians according to local resistance patterns.'}
],
check:'Typhoid is caused by:',
options:['Vibrio cholerae','Salmonella Typhi','Mycobacterium tuberculosis','Plasmodium falciparum'],answer:1,why:'Salmonella enterica serovar Typhi causes typhoid fever.',
trap:'Typhoid and cholera are both often water-associated, but their causative bacteria are different.',
memory:'Typhoid = Salmonella Typhi; faecal–oral transmission; sanitation and vaccination help prevent it.'
},
'Tuberculosis (TB)':{
hook:'Tuberculosis is an infectious disease most often affecting the lungs, but it can involve other organs.',
steps:[
{heading:'Know the bacterium and transmission',body:'TB is caused by Mycobacterium tuberculosis. It usually spreads through airborne particles released by a person with infectious pulmonary TB when they cough, speak or sing.'},
{heading:'Latent infection versus active disease',body:'In latent TB infection, the immune system contains the bacteria and the person has no symptoms and is not infectious. Active TB causes disease; symptoms may include persistent cough, fever, night sweats, fatigue and weight loss.'},
{heading:'Diagnosis and prevention',body:'Evaluation may use clinical assessment, chest imaging and laboratory tests of sputum or other samples. Treatment requires a combination of antibiotics for an extended period; completing the prescribed course helps prevent resistance.'}
],
check:'Which organism causes tuberculosis?',
options:['Salmonella Typhi','Mycobacterium tuberculosis','Vibrio cholerae','Candida albicans'],answer:1,why:'Mycobacterium tuberculosis is the causative bacterium.',
trap:'TB is usually airborne, unlike typhoid and cholera, which are commonly transmitted through contaminated food or water.',
memory:'TB = Mycobacterium tuberculosis; airborne spread; latent and active infection are different.'
},
'HIV infection':{
hook:'HIV is a virus that attacks immune-system cells. Understanding its target helps explain why untreated infection weakens immunity.',
steps:[
{heading:'What does HIV target?',body:'HIV mainly infects CD4 T lymphocytes, which coordinate immune responses. It uses reverse transcriptase to make DNA from its RNA genome and integrates viral DNA into the host cell genome.'},
{heading:'HIV and AIDS are not identical terms',body:'HIV is the virus and infection. AIDS is the advanced stage of HIV infection, defined by severe immune suppression or particular opportunistic infections and conditions.'},
{heading:'Testing, treatment and prevention',body:'Antiretroviral therapy suppresses viral replication and allows immune function to recover. Prevention includes safer practices, screened blood, sterile medical equipment and appropriate preventive medicines when indicated.'}
],
check:'Which immune cells are the main target of HIV?',
options:['Red blood cells','CD4 T lymphocytes','Platelets','Neutrophils only'],answer:1,why:'HIV primarily infects CD4 T lymphocytes, central coordinators of immune responses.',
trap:'HIV infection does not automatically mean a person has AIDS; AIDS is the advanced stage.',
memory:'HIV targets CD4 cells; reverse transcriptase makes DNA from RNA; ART suppresses viral replication.'
},
'Cholera':{
hook:'Cholera is an acute intestinal infection in which a bacterial toxin causes severe watery diarrhoea and fluid loss.',
steps:[
{heading:'Find the cause and route',body:'Cholera is caused by Vibrio cholerae and is usually acquired by ingesting contaminated water or food. Poor sanitation allows the organism to spread.'},
{heading:'Why does diarrhoea become severe?',body:'Cholera toxin alters signalling in intestinal epithelial cells, increasing chloride secretion and reducing sodium absorption. Water follows electrolytes into the intestinal lumen, producing profuse watery diarrhoea.'},
{heading:'Understand the public-health response',body:'The immediate priority is replacing water and electrolytes, commonly with oral rehydration solution; severe cases may need intravenous fluids. Safe water, sanitation, hygiene and vaccination help prevent outbreaks.'}
],
check:'Cholera is caused by:',
options:['Vibrio cholerae','Salmonella Typhi','Shigella dysenteriae','HIV'],answer:0,why:'Vibrio cholerae produces the toxin responsible for cholera.',
trap:'The dangerous feature is rapid dehydration from fluid loss, not invasion of the bloodstream by the bacteria.',
memory:'Cholera = Vibrio cholerae; contaminated water; toxin-driven watery diarrhoea; rehydration saves lives.'
},
'Influenza':{
hook:'Influenza is a contagious respiratory illness caused by influenza viruses. Its surface proteins help explain infection and variation.',
steps:[
{heading:'Know the virus',body:'Influenza viruses are enveloped viruses with segmented, negative-sense single-stranded RNA genomes. Types A and B cause most seasonal epidemics in humans.'},
{heading:'How it spreads and changes',body:'The virus spreads mainly through respiratory particles. Antigenic drift results from gradual mutations; antigenic shift is a major change associated with reassortment of genome segments and can occur in influenza A.'},
{heading:'Prevention and control',body:'Seasonal vaccination is updated to target expected circulating strains. Hand hygiene, staying home when ill and good ventilation help reduce spread. Antiviral medicines may be used in selected cases.'}
],
check:'Antigenic shift in influenza A is mainly associated with:',
options:['Reassortment of genome segments','Loss of the viral envelope only','Bacterial conjugation','Formation of spores'],answer:0,why:'Influenza A has a segmented genome, allowing reassortment and major antigenic change.',
trap:'Drift is gradual mutation; shift is a major change often due to reassortment.',
memory:'Influenza: segmented RNA; drift = gradual; shift = reassortment and major change.'
},
'Hepatitis':{
hook:'Hepatitis means inflammation of the liver. Several different viruses can cause it, and their transmission routes are not all the same.',
steps:[
{heading:'Compare the major viral types',body:'Hepatitis A and E commonly spread by the faecal–oral route, often through contaminated food or water. Hepatitis B, C and D are mainly transmitted through blood or certain body fluids; hepatitis D requires hepatitis B virus to replicate.'},
{heading:'Acute and chronic infection',body:'Some viral hepatitis infections resolve, while hepatitis B and C can become chronic and cause progressive liver damage, cirrhosis or liver cancer. Yellowing of skin and eyes may occur because bilirubin accumulates.'},
{heading:'Prevention depends on the virus',body:'Safe water and sanitation reduce hepatitis A and E transmission. Vaccines are available for hepatitis A and B; preventing hepatitis B also prevents hepatitis D. Blood screening and sterile equipment reduce blood-borne transmission.'}
],
check:'Which hepatitis virus requires hepatitis B virus for its life cycle?',
options:['HAV','HCV','HDV','HEV'],answer:2,why:'Hepatitis D virus depends on hepatitis B surface antigen.',
trap:'Do not group all hepatitis viruses under one transmission route: A/E are usually faecal–oral; B/C/D are mainly blood/body-fluid associated.',
memory:'A and E—faecal–oral; B, C and D—mainly blood/body fluids; D needs B.'
},
'Candidiasis':{
hook:'Candidiasis is an infection caused by Candida yeasts, which can normally live on the body without causing disease.',
steps:[
{heading:'Meet the organism',body:'Candida albicans is a common cause of candidiasis. It is a yeast-like fungus that can exist as budding yeast cells and, under some conditions, filamentous forms.'},
{heading:'Why can overgrowth occur?',body:'Changes in normal microbial communities, immune suppression, certain medicines and local conditions can allow Candida to overgrow. Infection may affect the mouth, skin, genital area or, in serious cases, the bloodstream.'},
{heading:'Classify the infection',body:'Superficial candidiasis affects mucosal surfaces or skin. Invasive candidiasis is a serious infection involving blood or internal organs, usually in people with major risk factors or healthcare exposure.'}
],
check:'Candida albicans belongs to which group?',
options:['Bacteria','Fungi','Protozoa','Viruses'],answer:1,why:'Candida is a yeast, which is a fungus.',
trap:'Candida is a fungus, not a bacterium. Antibiotics do not directly kill fungi and can sometimes disturb normal flora.',
memory:'Candidiasis = Candida yeast; opportunistic overgrowth; superficial or invasive disease.'
},
'Innate and acquired immunity':{
hook:'The immune system has a rapid general defence and a slower, highly specific defence that can remember previous encounters.',
steps:[
{heading:'Innate immunity acts first',body:'Innate immunity includes physical barriers such as skin and mucous membranes, chemical defences, phagocytic cells, natural killer cells, inflammation and complement. It responds rapidly and recognises broad patterns.'},
{heading:'Acquired immunity is specific',body:'Adaptive immunity involves B lymphocytes and T lymphocytes. B cells can become plasma cells that secrete antibodies; T cells coordinate responses or kill infected cells. The first response is usually slower than a later response.'},
{heading:'Memory improves future responses',body:'Memory B and T cells remain after an infection or vaccination. On re-exposure to the same antigen, the immune response is usually faster and stronger.'}
],
check:'Which type of immunity produces immunological memory?',
options:['Innate only','Adaptive (acquired)','Physical barrier only','Inflammation only'],answer:1,why:'Adaptive immunity produces antigen-specific memory cells.',
trap:'Innate immunity is fast and broad; adaptive immunity is specific and develops memory.',
memory:'Innate = immediate, broad; adaptive = specific, B/T cells, memory.'
},
'Antigens and antibodies':{
hook:'An antigen is recognised by the immune system; an antibody is a protein made by B-cell-derived plasma cells that binds a specific antigen.',
steps:[
{heading:'What is an antigen?',body:'An antigen is a molecule or molecular structure that can be specifically recognised by antibodies or immune receptors. Small recognised regions are called epitopes.'},
{heading:'Understand antibody structure',body:'An antibody is a Y-shaped immunoglobulin made of two heavy and two light chains. Variable regions bind antigen; constant regions help determine antibody class and interact with immune components.'},
{heading:'Connect binding to defence',body:'Antibodies can neutralise toxins or viruses, clump particles, mark pathogens for phagocytosis and activate complement. Different antibody classes have different roles and locations.'}
],
check:'Which cells secrete large amounts of antibodies?',
options:['Plasma cells','Red blood cells','Platelets','Neurons'],answer:0,why:'Activated B lymphocytes can differentiate into plasma cells that secrete antibodies.',
trap:'Antigens and antibodies are not the same: antigen is the target; antibody is a specific binding protein.',
memory:'Antigen = recognised target; antibody = Y-shaped immunoglobulin made by plasma cells.'
},
'Vaccines: live attenuated, inactivated and toxoid':{
hook:'Vaccines train the immune system to recognise a threat before a person encounters the disease-causing form.',
steps:[
{heading:'Live attenuated vaccines',body:'These contain a weakened form of a pathogen that can usually replicate to a limited extent without causing disease in healthy people. They often produce strong, long-lasting immune responses but are unsuitable for some immunocompromised people.'},
{heading:'Inactivated vaccines',body:'These contain pathogens that have been killed or inactivated so they cannot replicate. They are generally safer for immunocompromised people but may require multiple doses or boosters.'},
{heading:'Toxoid vaccines',body:'A toxoid is a bacterial toxin that has been inactivated so it cannot cause its toxic effect but can still stimulate immunity against the toxin. Tetanus and diphtheria vaccines are classic examples.'}
],
check:'A toxoid vaccine is designed to generate immunity against:',
options:['A bacterial toxin','A parasite egg','A human chromosome','A fungal spore only'],answer:0,why:'Toxoid vaccines use an inactivated toxin to stimulate protective antitoxin immunity.',
trap:'Toxoid vaccines target toxins, not the whole organism directly.',
memory:'Live attenuated = weakened living pathogen; inactivated = killed pathogen; toxoid = inactivated toxin.'
},
'Tissue and organ transplantation':{
hook:'Transplantation replaces damaged tissue or an organ with healthy donor material. The major biological challenge is immune compatibility.',
steps:[
{heading:'Know the transplant types',body:'Autografts use tissue from the same person; isografts occur between genetically identical individuals; allografts occur between different members of the same species; xenografts cross species.'},
{heading:'Why can rejection occur?',body:'The immune system may recognise donor antigens, especially HLA molecules, as foreign. T cells and antibodies can contribute to graft rejection, so matching and immunosuppressive medicines are important.'},
{heading:'Balance benefit and risk',body:'Transplantation can restore essential function, but recipients need monitoring for rejection, infection and medicine side effects. Donor screening and careful tissue matching improve outcomes.'}
],
check:'A transplant between two unrelated humans is usually a:',
options:['Autograft','Allograft','Xenograft','Isograft'],answer:1,why:'An allograft is transferred between genetically different members of the same species.',
trap:'Allograft = same species, genetically different; xenograft = different species.',
memory:'Auto = self; iso = identical; allo = same species, different genetics; xeno = different species.'
},
'In-vitro fertilization (IVF)':{
hook:'IVF is an assisted reproductive technology in which fertilisation occurs outside the body under controlled laboratory conditions.',
steps:[
{heading:'Prepare and collect',body:'Ovarian stimulation may support development of multiple follicles. Mature oocytes are collected, and sperm is prepared for fertilisation.'},
{heading:'Fertilisation in the laboratory',body:'An oocyte and sperm are brought together in a laboratory dish, or a sperm may be injected into an oocyte using intracytoplasmic sperm injection. Fertilised eggs are monitored as embryos develop.'},
{heading:'Embryo transfer',body:'An embryo may be transferred into the uterus. Implantation, if it occurs, takes place in the uterine lining. IVF can help with several causes of infertility, but success varies with age and medical factors.'}
],
check:'In IVF, where does fertilisation occur?',
options:['Inside the uterus','Outside the body in a laboratory','Inside the ovary','Inside the cervix'],answer:1,why:'The egg and sperm are brought together outside the body in laboratory conditions.',
trap:'Fertilisation occurs in the laboratory; embryo transfer is a later step into the uterus.',
memory:'IVF sequence: ovarian stimulation → egg collection → fertilisation → embryo culture → embryo transfer.'
},
'Amniocentesis':{
hook:'Amniocentesis is a prenatal diagnostic procedure that examines cells and substances in amniotic fluid.',
steps:[
{heading:'What is sampled?',body:'A clinician uses ultrasound guidance to collect a small sample of amniotic fluid from around the developing fetus. The fluid contains fetal cells and biochemical substances.'},
{heading:'What can it help detect?',body:'Laboratory analysis can identify certain chromosomal or genetic conditions and may assess selected fetal conditions. It is a diagnostic test, unlike screening tests that estimate probability.'},
{heading:'Understand the limitations',body:'Amniocentesis is invasive and carries a small risk of complications, so it is offered with counselling when clinically appropriate. It does not test for every possible condition.'}
],
check:'Amniocentesis involves sampling:',
options:['Amniotic fluid','Maternal bone marrow','Placental blood only','Cerebrospinal fluid'],answer:0,why:'The procedure collects amniotic fluid surrounding the fetus.',
trap:'Amniocentesis is diagnostic, not a routine method for selecting fetal sex or a replacement for all prenatal screening.',
memory:'Amniocentesis = ultrasound-guided amniotic fluid sample for selected prenatal diagnosis.'
},
'Transgenic animals':{
hook:'A transgenic animal carries a deliberately introduced gene from another source in its genetic material.',
steps:[
{heading:'What makes an animal transgenic?',body:'A transgene is introduced into an animal genome using genetic engineering. If it is incorporated into cells that contribute to reproduction, it may be inherited by offspring.'},
{heading:'Why are transgenic animals made?',body:'They can help researchers study gene function and human disease, produce useful biological molecules, or investigate traits such as growth and disease resistance.'},
{heading:'Consider ethics and biosafety',body:'Genetic modification requires assessment of animal welfare, environmental effects, food safety where relevant and responsible containment. A transgenic organism is not simply an organism exposed to a medicine.'}
],
check:'A transgenic animal is one that:',
options:['Has an introduced foreign gene in its genome','Has no DNA','Is always a hybrid species','Cannot reproduce'],answer:0,why:'Transgenic animals carry an introduced gene in their genetic material.',
trap:'Transgenic means genetically engineered with introduced DNA; it does not mean merely cross-bred.',
memory:'Transgenic animal = introduced gene; uses include research and production of biological products.'
},
'Dairy and beverage microbes':{
hook:'Microorganisms are useful in food production because their enzymes transform sugars and other ingredients into desired products.',
steps:[
{heading:'Milk fermentation',body:'Lactic acid bacteria such as Lactobacillus and Streptococcus thermophilus ferment lactose into lactic acid. The falling pH changes milk proteins and helps produce yoghurt and fermented dairy foods.'},
{heading:'Cheese and other fermented foods',body:'Different starter cultures and ripening microbes create the texture and flavour of cheeses. Specific bacteria and moulds are selected for particular products.'},
{heading:'Beverage production',body:'Yeasts such as Saccharomyces cerevisiae ferment sugars to ethanol and carbon dioxide. In bread-making carbon dioxide raises dough; in some beverages fermentation products are retained.'}
],
check:'Which microorganism is commonly used in bread and many beverage fermentations?',
options:['Saccharomyces cerevisiae','Plasmodium vivax','Mycobacterium tuberculosis','Amoeba proteus'],answer:0,why:'Saccharomyces cerevisiae is a yeast used for alcoholic fermentation and bread-making.',
trap:'Lactic acid bacteria are central to yoghurt; yeast is central to alcoholic fermentation and bread rising.',
memory:'Lactobacillus / Streptococcus → yoghurt; Saccharomyces → ethanol + CO₂.'
},
'Sewage and drinking-water treatment':{
hook:'Water treatment removes physical, chemical and biological contaminants to protect public health and aquatic environments.',
steps:[
{heading:'Drinking-water treatment',body:'A typical treatment train may include screening, coagulation and flocculation, sedimentation, filtration and disinfection. The exact process depends on the source-water quality.'},
{heading:'Why disinfect?',body:'Disinfection reduces disease-causing microorganisms. Chlorination is widely used because it can provide a residual disinfectant in distribution systems; ultraviolet light and ozone are other methods.'},
{heading:'Sewage treatment',body:'Primary treatment removes settleable solids. Secondary biological treatment uses microbes to break down organic matter, often in activated-sludge systems or biofilters. Further treatment may remove nutrients and pathogens before discharge or reuse.'}
],
check:'Which stage commonly uses microorganisms to break down organic matter in sewage?',
options:['Secondary treatment','Screening only','Coagulation only','Storage only'],answer:0,why:'Secondary treatment uses microbial communities to degrade organic pollutants.',
trap:'Drinking-water treatment and sewage treatment have different goals, although both may include filtration and disinfection.',
memory:'Sewage: primary = physical solids removal; secondary = biological breakdown; tertiary = advanced polishing.'
},
'Biocontrol agents':{
hook:'Biological control uses living organisms or their products to reduce pests and pathogens, often lowering dependence on chemical pesticides.',
steps:[
{heading:'Natural enemies control pests',body:'Predators, parasitoids and pathogens can suppress pest populations. For example, ladybird beetles feed on aphids, while some parasitic wasps develop in insect pests.'},
{heading:'Microbial biocontrol',body:'Bacillus thuringiensis produces proteins toxic to certain insect larvae. Some fungi and viruses also infect specific pests and can be used as biological control agents.'},
{heading:'Use the right organism carefully',body:'Effective biocontrol depends on host specificity, environmental conditions and ecological monitoring. Introducing a non-native control organism without assessment can create unintended ecological problems.'}
],
check:'Bacillus thuringiensis is used mainly as a:',
options:['Biological insect control agent','Human vaccine','Nitrogen-fixing crop only','Fungal pathogen'],answer:0,why:'Bt produces insecticidal proteins that affect susceptible insect larvae.',
trap:'Biocontrol is not automatically risk-free; specificity and ecological impact must be assessed.',
memory:'Biocontrol: predators, parasitoids and pathogens; Bt is a well-known microbial insecticide.'
},
'Animal behaviour: reflex actions, taxis and migration':{
hook:'Animal behaviour can be a rapid response, a directional movement or a seasonal journey. These terms describe different patterns.',
steps:[
{heading:'Reflex actions are rapid responses',body:'A reflex is a fast, automatic response to a stimulus. A reflex arc commonly includes a receptor, sensory neuron, integration centre, motor neuron and effector.'},
{heading:'Taxis is directed movement',body:'Taxis is movement toward or away from a stimulus. Positive phototaxis means movement toward light; negative geotaxis means movement against gravity.'},
{heading:'Migration is longer-distance movement',body:'Migration is regular movement between regions, often linked to breeding, food availability or seasonal conditions. It can involve navigation using environmental cues and inherited behavioural programmes.'}
],
check:'Movement of an organism toward light is called:',
options:['Negative phototaxis','Positive phototaxis','Reflex action','Hibernation'],answer:1,why:'Positive phototaxis is directed movement toward a light source.',
trap:'A reflex is a rapid automatic response; taxis is directed movement relative to a stimulus; migration is longer-distance movement.',
memory:'Reflex = automatic response; taxis = directed movement; migration = seasonal or regular long-distance movement.'
},
'Air, water and soil pollution; pesticides':{
hook:'Pollution occurs when substances or energy enter the environment at levels that harm organisms or disrupt ecosystems.',
steps:[
{heading:'Air and water pollution',body:'Air pollutants include particulate matter, nitrogen oxides, sulfur dioxide and ground-level ozone. Water pollution can involve pathogens, nutrients, toxic chemicals, plastics and sediment.'},
{heading:'Soil pollution and pesticides',body:'Soil can be contaminated by heavy metals, industrial waste and persistent chemicals. Pesticides help control pests but may harm non-target organisms, persist in ecosystems or move through food webs.'},
{heading:'Understand bioaccumulation and biomagnification',body:'Bioaccumulation is the build-up of a substance within an organism over time. Biomagnification is an increase in concentration at higher trophic levels for certain persistent substances.'}
],
check:'An increase in concentration of a persistent pollutant at higher trophic levels is:',
options:['Biodegradation','Biomagnification','Nitrogen fixation','Eutrophication'],answer:1,why:'Biomagnification describes increasing concentration through successive trophic levels.',
trap:'Bioaccumulation occurs within an organism; biomagnification occurs across trophic levels.',
memory:'Pollution affects air, water and soil; bioaccumulation = within organism; biomagnification = up food chain.'
},
'Aquatic, terrestrial and volant adaptations':{
hook:'Adaptations are inherited features that improve survival or reproduction in a particular environment.',
steps:[
{heading:'Aquatic adaptations',body:'Aquatic animals may have streamlined bodies, fins or flippers, buoyancy adaptations and mechanisms for extracting dissolved oxygen. Fish gills provide a large surface area for gas exchange in water.'},
{heading:'Terrestrial adaptations',body:'Land animals need support against gravity, protection against water loss and ways to breathe air. Limbs, waterproof coverings, internal fertilisation in many groups and efficient excretory systems are examples.'},
{heading:'Volant adaptations',body:'Flying animals often have wings, reduced body mass and strong flight muscles. Birds have feathers and lightweight skeletal features; bats have a flight membrane supported by elongated digits.'}
],
check:'Which feature is especially associated with flight in birds?',
options:['Feathers','Water vascular system','Mantle','Nephridia only'],answer:0,why:'Feathers form the flight surface and also provide insulation and display functions.',
trap:'Adaptations are not deliberate changes made because an individual needs them; they evolve across generations through heritable variation and selection.',
memory:'Aquatic—streamlining and gills; terrestrial—support and water conservation; volant—wings and flight specialisations.'
},
'Biodiversity and conservation biology':{
hook:'Biodiversity is the variety of life. Conservation biology studies how to protect species, genes and ecosystems.',
steps:[
{heading:'Three levels of biodiversity',body:'Genetic diversity is variation within a species; species diversity is the variety and relative abundance of species; ecosystem diversity is the variety of habitats and ecological communities.'},
{heading:'Why biodiversity matters',body:'Biodiversity supports ecosystem functions such as pollination, nutrient cycling, soil formation, water purification and resilience. It also has cultural, scientific, economic and intrinsic value.'},
{heading:'Conservation approaches',body:'In-situ conservation protects species in their natural habitats, such as national parks and reserves. Ex-situ conservation protects components of biodiversity outside natural habitats, such as seed banks, botanical gardens and captive breeding programmes.'}
],
check:'Conservation of a species within its natural habitat is called:',
options:['Ex-situ conservation','In-situ conservation','Artificial selection','Domestication'],answer:1,why:'In-situ conservation protects organisms in their natural ecosystems.',
trap:'National parks are in-situ; seed banks and zoos are ex-situ conservation approaches.',
memory:'Biodiversity levels: genetic, species, ecosystem. In-situ = natural habitat; ex-situ = outside habitat.'
},
'Protected areas and biodiversity hotspots':{
hook:'Protected areas conserve habitats and species, while biodiversity hotspots identify regions with exceptional endemism and high threat.',
steps:[
{heading:'What is a protected area?',body:'Protected areas are geographically defined places managed for long-term conservation. National parks, wildlife reserves and conservation areas are examples, with rules varying by category and country.'},
{heading:'What makes a biodiversity hotspot?',body:'A hotspot must have at least 1,500 endemic vascular plant species and must have lost at least 70 percent of its original natural vegetation. The concept highlights places with high irreplaceability and threat.'},
{heading:'Why does this matter in Nepal?',body:'Nepal spans major ecological zones and supports diverse habitats, from lowland forests to high mountains. Protected landscapes help conserve wildlife corridors, watersheds and threatened species.'}
],
check:'A biodiversity hotspot must have lost at least what proportion of its original natural vegetation?',
options:['10%','30%','50%','70%'],answer:3,why:'The hotspot criterion includes at least 70 percent loss of original natural vegetation.',
trap:'High species richness alone is not enough to qualify as a hotspot; endemism and habitat loss criteria both matter.',
memory:'Hotspot criteria: ≥1,500 endemic vascular plants and ≥70% original habitat loss.'
},
'Ramsar sites and IUCN categories':{
hook:'Wetlands and threatened-species categories are two important tools for conservation planning.',
steps:[
{heading:'Ramsar sites protect wetlands',body:'The Ramsar Convention is an international agreement focused on the conservation and wise use of wetlands. Wetlands support water birds, fish, flood regulation, water purification and livelihoods.'},
{heading:'IUCN categories describe extinction risk',body:'The IUCN Red List uses categories such as Least Concern, Near Threatened, Vulnerable, Endangered, Critically Endangered, Extinct in the Wild and Extinct, alongside Data Deficient and Not Evaluated.'},
{heading:'Use the categories accurately',body:'Vulnerable, Endangered and Critically Endangered are threatened categories. A Ramsar designation identifies an internationally important wetland; it is not an IUCN extinction-risk category for a species.'}
],
check:'Which three IUCN categories are collectively called threatened?',
options:['LC, NT and DD','VU, EN and CR','EW, EX and NE','NT, LC and EX'],answer:1,why:'Vulnerable, Endangered and Critically Endangered are the threatened categories.',
trap:'Ramsar is about wetlands; IUCN Red List categories assess species extinction risk.',
memory:'Threatened = VU + EN + CR. Ramsar = internationally important wetlands.'
},
'Endangered species of Nepal':{
hook:'Nepal’s varied habitats support distinctive wildlife, but habitat loss, poaching, conflict and environmental change threaten some species.',
steps:[
{heading:'Recognise threatened wildlife',body:'Species of conservation concern in Nepal include the Bengal tiger, greater one-horned rhinoceros, snow leopard, red panda, wild water buffalo and gharial. Their habitats range from Terai grasslands and wetlands to high mountain forests.'},
{heading:'Understand the main threats',body:'Major pressures include habitat fragmentation, illegal wildlife trade, human–wildlife conflict, invasive species, pollution and climate change. Different species face different combinations of threats.'},
{heading:'Connect conservation with action',body:'Protected areas, habitat corridors, anti-poaching work, community forestry, wetland protection and local participation support conservation. Monitoring populations helps assess whether actions are effective.'}
],
check:'Which of these is strongly associated with high-altitude Himalayan habitats in Nepal?',
options:['Snow leopard','Gharial','Gangetic dolphin only','One-horned rhinoceros'],answer:0,why:'Snow leopards inhabit high mountain ecosystems of the Himalaya.',
trap:'Do not mix species and habitats: rhinos are associated with Terai grasslands and wetlands; snow leopards with high mountains.',
memory:'Nepal conservation examples: tiger and rhino—Terai; snow leopard—high Himalaya; red panda—temperate mountain forests.'
}
};

for (const [topic, guide] of Object.entries(zoologyGuideSeeds)) {
  if (!topicLessons[topic]) {
    topicLessons[topic] = {
      title: topic,
      hook: guide.hook,
      explanation: guide.steps.map(step => step.body),
      comparison: guide.steps.map((step, index) => ({label:step.heading, value:step.body})),
      analogy: guide.memory,
      examFocus: guide.trap,
      check: guide.check,
      options: guide.options,
      answer: guide.answer,
      why: guide.why
    };
  }
  if (!teacherLessons[topic]) {
    teacherLessons[topic] = {
      sections: guide.steps,
      commonMistake: guide.trap,
      memoryLine: guide.memory
    };
  }
}

};
