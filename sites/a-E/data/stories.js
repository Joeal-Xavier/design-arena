/* Service Record: the single content file.
   Add a story by copying one object into STORIES. Pages render from this file only.
   Body items: a string is a paragraph; {h: "..."} is a heading; {q: "..."} is a pull quote.
   Every person here is fictional. Every story is a SAMPLE. */
window.WARS = [
  { id: "sa", name: "South African War", years: "1899 to 1902", blurb: "New Zealand’s first overseas war, fought by mounted riflemen on the veldt." },
  { id: "ww1", name: "First World War", years: "1914 to 1918", blurb: "Gallipoli, the Western Front, the hospitals and the long wait at home." },
  { id: "ww2", name: "Second World War", years: "1939 to 1945", blurb: "The desert, the air war over Europe and the islands of the Pacific." },
  { id: "korea", name: "Korea", years: "1950 to 1953", blurb: "Gunners, sailors and infantry under a United Nations flag." },
  { id: "malaya", name: "Malaya and Borneo", years: "1948 to 1966", blurb: "Jungle patrols in the Malayan Emergency and the Borneo Confrontation." },
  { id: "vietnam", name: "Vietnam", years: "1964 to 1972", blurb: "A divisive war, and a long road to being properly welcomed home." },
  { id: "peace", name: "Peacekeeping", years: "1950s to today", blurb: "Monitors, engineers and medics keeping fragile ceasefires." }
];

window.STORIES = [
  {
    id: "the-horse-and-the-drought",
    war: "sa",
    kind: "map",
    title: "The Horse That Outlasted the Drought",
    name: "Trooper Edmund Tarrant (fictional)",
    place: "The Transvaal veldt",
    period: "1900 to 1902",
    summary: "A farm boy from the Canterbury plains learns that on the veldt the horse matters more than the rifle.",
    body: [
      "Edmund Tarrant had broken horses since he was twelve, so when the mounted contingent was called for he assumed the army would want him for exactly that. He was right, though not in the way he expected. The war he joined was not decided by charges. It was decided by water, forage and the stamina of animals that had never seen country like this.",
      "More than six thousand New Zealanders served in the South African War, most of them as mounted riflemen. They sailed from late 1899 in ships that smelled of hay and horse, and they landed on a high, dry plateau where the grass was thin and the distances were enormous. A rider might cover thirty miles in a day and see no one at the end of it.",
      { h: "The animal first" },
      "In this sample story, Tarrant’s routine is built around his horse. He checks its feet before he eats. He rations the water in his bottle so that the horse can have the last cup. The veldt had a drought that year, and every rider soon learned that a lame or starving horse meant a man on foot, and a man on foot, days from a supply column, was in real trouble.",
      "Tarrant’s letters home, as we imagine them, say little about fighting. They talk about saddle sores, about the price of oats, about a mare he calls Biscuit who refuses to cross a stream until he has gone first. Historians who read real soldiers’ letters from this war often notice the same thing: the daily business of keeping animals and men alive fills the page, and the fighting is mentioned briefly, if at all.",
      { q: "The rifle I can clean in ten minutes. The horse wants looking at all day, and she knows when I forget." },
      { h: "A different kind of war" },
      "The conflict changed as it went on. After the large set battles of the first year, the Boer forces turned to small, fast-moving commando raids. The British response included columns that swept the countryside, lines of blockhouses strung across the land, and the burning of farms. It was a hard, ugly phase, and it left bitterness in South Africa that lasted for generations. Students today are often surprised to learn how much of the war was fought this way.",
      "Disease was the other enemy. Typhoid, then called enteric fever, killed many more soldiers across all armies than bullets did. In our sample story Tarrant falls ill for three weeks in a field hospital, and what he remembers afterwards is not the fever but a nurse who read him the cricket scores from a week-old newspaper.",
      { h: "Coming home" },
      "The war ended with a peace treaty signed in May 1902. The contingents came home to parades and speeches, and then to ordinary life. Tarrant’s imagined return to the plains is quiet. Biscuit does not come back with him; most of the horses were left behind or died. He buys a young colt the following spring and names it for the mare.",
      "Why does this war matter in New Zealand’s history? It was the first time the country sent troops overseas to fight, and it shaped ideas about national character, about the capable rider and the practical colonial soldier, that would be tested again in 1914. It is also a reminder that the stories we inherit are incomplete. The people who lived in the country being fought over rarely appear in them, and a careful reader should always ask who is missing.",
      "If you are researching a family member from this period, start with the nominal rolls of the contingents, then look for newspaper letters from the front, which families often kept. Ask what the horse’s name was. It is a small detail, and it usually unlocks the rest."
    ]
  },
  {
    id: "a-letter-written-twice",
    war: "ww1",
    kind: "document",
    title: "A Letter Written Twice",
    name: "Private Walter Haldane (fictional)",
    place: "Egypt and the Gallipoli peninsula",
    period: "1915",
    summary: "Two versions of the same letter show what a soldier wanted to say and what he thought his mother could bear to read.",
    body: [
      "Private Walter Haldane wrote the first letter on a biscuit tin lid balanced on his knee. It was frank, a little frightened, and not very polite about the flies. He read it back, folded it small, and put it in his pocket. Then he wrote the second letter, the one that was posted.",
      "This is a sample story built around a very common experience of the First World War. Letters were the only link between soldiers and home, and almost everyone wrote with two readers in mind: the person at the kitchen table, and the censor in an office who might cut anything that gave away a position or lowered morale. Many soldiers added a third reader, themselves, deciding what they were prepared to put into words.",
      { h: "Training in the sand" },
      "New Zealand troops reached Egypt in late 1914 to train before going on to Europe. Plans changed, and in April 1915 they landed on the Gallipoli peninsula with the Australians, as part of a joint force that came to be called the Anzacs. The landing was made in the dark on a narrow beach under steep, scrubby hills, and the ground itself became the enemy of the campaign.",
      "Haldane’s second letter mentions the view. It tells his mother that the sea is a colour he has no name for and that a man in his section plays the mouth organ at dusk. It does not mention the water ration, the dysentery that swept through the trenches, or the constant noise.",
      { q: "Tell Dad the sheep dog has nothing on the mules here. Tell yourself I am eating well." },
      { h: "Reading what is left unsaid" },
      "Historians who work with letters like these learn to read gaps. A sudden change of subject can be a sign of distress. A cheerful tone that is slightly too insistent may be the writer persuading himself. Teachers often ask students to write both versions of a letter, the honest one and the posted one, to feel how that difference works.",
      "The campaign dragged through the summer. In August, New Zealand troops took part in a major offensive that included the fight for a ridge called Chunuk Bair, at a heavy cost. By December the Allies had decided to withdraw, and the evacuation was carried out so quietly that it is remembered as one of the campaign’s few clear successes.",
      "In our story Haldane is evacuated sick and spends weeks in a hospital in Egypt. He is not the hero of any great action. He is simply there, and then he is not, and the letters are what remain. His mother keeps both versions in a tin, the posted one flat and the other folded small.",
      { h: "Why the day is remembered" },
      "The anniversary of the landing, 25 April, is now observed in New Zealand as Anzac Day, with dawn services held in towns of every size. The day began as a way of grieving a great loss and has changed in meaning many times since. Students are often encouraged to ask what the day means to different generations and to people with different connections to the war.",
      "If you have letters in your own family, handle them gently and photograph them before anything else. Check the date, the address and any censor’s stamp, and note anything crossed out. The crossings-out are often the most honest part."
    ]
  },
  {
    id: "the-nurse-and-her-ledger",
    war: "ww1",
    kind: "portrait",
    title: "The Nurse Who Kept a Ledger",
    name: "Sister Margaret Oakes (fictional)",
    place: "A hospital in England and a ship at sea",
    period: "1917 to 1918",
    summary: "A nursing sister records every night shift in a small account book, and the numbers tell a story of their own.",
    body: [
      "Margaret Oakes was trained in a provincial New Zealand hospital where the biggest emergencies were farm accidents and influenza. Nothing in that training prepared her for a ward of forty men arriving in a single night, but a great deal of it turned out to matter: cleanliness, routine, and the discipline of noticing small changes in a patient.",
      "This is a sample story. Margaret is fictional, but the world around her is real. Several hundred New Zealand nurses served overseas in the First World War, on hospital ships, in military hospitals in Egypt and England, and close to the front lines in France. They worked long shifts, often with limited supplies, and they were among the first people to see what modern warfare did to the human body.",
      { h: "The ledger" },
      "Margaret keeps a small account book, the sort a grocer might use. At the end of each night shift she writes the date, the number of men admitted, and one line about something that was not a number. A boy who asked for a cup of tea in exactly the way his grandmother made it. A man who could not stop apologising. A soldier who wanted only to be told what day it was.",
      "The ledger is a device we have invented to show how people coped with scale. Wars produce statistics, and statistics can make us forget that each figure had a name. Margaret’s habit of pairing a count with a human detail is her way of refusing that forgetting.",
      { q: "Thirty-one admitted. One of them hummed all night, and I did not have the heart to ask him to stop." },
      { h: "The autumn of 1917" },
      "In October 1917 a major attack near Passchendaele in Belgium produced the worst single day for casualties in New Zealand’s military history, and hospitals far behind the lines felt the effect within days. Nurses worked through the night and slept in snatches. In our story the ledger has a gap of three days, and Margaret writes a single line to explain it: “No time.”",
      "Nurses also faced the long, quiet cases, men with injuries that would never fully heal, and men whose nerves had been shaken by shelling. The medical language of the time, shell shock, was crude, but the nurses’ practical response was often humane: a regular routine, a quiet room, patience.",
      { h: "After the war" },
      "When the war ended in November 1918, many nurses stayed to care for patients through the influenza pandemic that followed, which killed more people worldwide than the war itself. Margaret returns home in 1919, and puts the ledger in a drawer. Her niece finds it decades later.",
      "Research tip: nurses’ service records, ship passenger lists and hospital histories can usually be traced through national archives. If a nurse in your family kept a diary or an account book, treat it as a primary source of the highest value. It was written close to the moment, by someone who was paying attention."
    ]
  },
  {
    id: "maps-of-the-western-desert",
    war: "ww2",
    kind: "map",
    title: "Maps of the Western Desert",
    name: "Sapper Ian Rennick (fictional)",
    place: "North Africa",
    period: "1941 to 1943",
    summary: "A surveyor learns that in a landscape with no landmarks, the map is a kind of promise.",
    body: [
      "In the desert there were no hedges, no roads worth the name, and very few hills. A man could drive all day in a straight line and be no closer to anywhere. Ian Rennick, a surveyor’s assistant from the Manawatū before the war, found that the army’s need for good maps matched the skills he already had.",
      "This is a sample story. It draws on the general history of the New Zealand Division in the Second World War, which fought in Greece, Crete and North Africa before moving on to Italy. In the desert campaigns of 1941 and 1942, movement was everything: columns of vehicles spread across hundreds of kilometres of open ground, navigating by the sun, the odometer and the stars.",
      { h: "Dead reckoning" },
      "Navigation in the desert was done by what sailors call dead reckoning: you know where you started, your speed, your heading and the time, and from these you work out where you are. A small error at the start grew into a large one by evening. Rennick’s job in our story is to check the work of the navigators, comparing aerial photographs and compass bearings to correct the maps.",
      "He becomes known in his section for a kind of stubborn calm. He draws the same careful lines whether the guns are quiet or loud. He keeps his pencils sharpened in a sock to stop them breaking. The other men tease him about it and, when they are lost, they are very glad of him.",
      { q: "A map is only a promise that someone was here before you and wrote down what they saw." },
      { h: "Weather, thirst and boredom" },
      "Veterans of the desert often said that the hardest enemies were not the opposing army but the conditions: the dust that got into every mechanism, the flies, the cold nights after scorching days, and the long stretches of boredom between brief, intense actions. Water was precious, and a standard daily ration was small. Tea, brewed in a tin over a petrol fire, was a daily ceremony that held the company together.",
      "By late 1942, the campaign turned at El Alamein, and the Allied armies advanced west. The New Zealanders took part in wide flanking movements across the desert that depended on exactly the kind of careful navigation Rennick had been practising. In March 1943 such a flanking march helped force a decisive result in Tunisia, and the North African campaign ended soon after.",
      { h: "What the map became" },
      "After the war Rennick goes back to surveying. He draws boundaries for farms, and he remarks to his daughter that peacetime maps are easier because the lines do not shoot back. The line is a joke he has told before, and she understands now that it is also a way of saying something serious.",
      "For researchers, maps are a rich and often overlooked source. A hand-annotated map in a family collection can show a route, a campsite or a place name that appears nowhere else. Photograph it flat, front and back, and record where it was found."
    ]
  },
  {
    id: "eleven-letters-from-a-bomber-station",
    war: "ww2",
    kind: "document",
    title: "Eleven Letters from a Bomber Station",
    name: "Flight Sergeant Colin Aberdare (fictional)",
    place: "Eastern England",
    period: "1943 to 1944",
    summary: "A young wireless operator from Otago writes home eleven times and never once mentions what he is afraid of.",
    body: [
      "Thousands of New Zealanders served as aircrew in the Second World War, most of them in the Royal Air Force, which accepted trainees from across the Commonwealth. They trained in New Zealand, often continued in Canada, and finished in England, where they joined crews of seven drawn from many nations. Colin Aberdare, our fictional wireless operator, is one of them.",
      "This is a sample story told through eleven letters. We do not read them all. We read the shape of them, which is more revealing than any single page. They begin with news of the weather and the food. They end, again and again, with the same request: send a photograph of the dog.",
      { h: "A crew of seven" },
      "A bomber crew in this era was a tiny, tight community. The pilot, navigator, bomb aimer, wireless operator, flight engineer and two gunners depended on each other completely, and many of the friendships formed were closer than those with family. Colin’s crew includes a Canadian, two Englishmen and a Welsh engineer who sings hymns while he works.",
      "Between operations, life on the station was oddly ordinary. There were games of cards, bicycle rides to a village pub, and a mess where the cook could produce a decent pie from almost nothing. The contrast with what happened on operational nights was sharp, and many airmen said afterwards that this contrast was the hardest thing to explain to people at home.",
      { q: "Tell Mum the pie was excellent and that we are all very well looked after. Please send the dog." },
      { h: "The cost" },
      "Bomber Command suffered heavy casualties, and the odds on any one tour were not good. The campaign is also a subject of continuing debate among historians, who ask hard questions about its strategy and its effect on civilians in Germany. A respectful reading of the history can hold both things at once: deep respect for the young men who flew, and honest questions about the decisions made above them.",
      "In our story, Colin’s eleventh letter is the last in the bundle. It is not dramatic. It is a short note about a village dance, a girl called Joan who taught him a new step, and a request for socks. The reader, knowing what the history tells us, feels the weight of the ordinary details.",
      { h: "What families kept" },
      "After the war, many New Zealand families received a final package of belongings and a letter from a commanding officer. Some kept these in biscuit tins. Others placed them in a drawer and rarely spoke of them. Today, descendants are often the ones who finally open the tin and begin asking questions.",
      "If you have a relative who served in the air war, official service files, squadron records and crew lists are good places to start. Many have been digitised. Treat the letters as the heart of the research, though. They tell you not only what happened but what it felt like to be twenty and a long way from home."
    ]
  },
  {
    id: "cold-hills-warm-tea",
    war: "korea",
    kind: "medal",
    title: "Cold Hills, Warm Tea",
    name: "Gunner Barry Whitcombe (fictional)",
    place: "The Korean peninsula",
    period: "1951 to 1953",
    summary: "A gunner from Taranaki finds that a war many call forgotten was, for those in it, bitterly cold and very real.",
    body: [
      "Korea is sometimes called the forgotten war, a phrase that veterans have mixed feelings about. It is true that it receives less attention in school history than the two world wars. It is also true that more than a thousand New Zealanders served on land and at sea, under a United Nations flag, in a conflict that was not easy to describe at home.",
      "This is a sample story. Barry Whitcombe is a fictional gunner in a New Zealand artillery regiment, part of a Commonwealth force that supported infantry in rugged, hilly country. The war began in June 1950, when forces from the north crossed into the south, and the United Nations asked its members to help. New Zealand agreed, and also sent frigates to patrol the coast.",
      { h: "The cold" },
      "The thing every Korean War veteran mentions first is the winter. Temperatures dropped far below freezing. Barry’s regiment fights the cold as much as anything: guns that need warming, boots that stiffen, a ration of tea that is cold before it reaches the lips. The cook, a man from Invercargill who has seen worse weather at home, becomes a minor hero for finding ways to keep a fire going in a windy valley.",
      "Gunnery is precise, repetitive work. A call comes through from forward observers, numbers are worked out, and the guns fire. Barry’s job is to load. He counts rounds in his sleep. In his letters he tells his sister that the hardest part is not the noise but the waiting between calls, when a man has time to think.",
      { q: "Down here the tea is warm and the hills are cold. Up there it is the other way round, and they do not complain." },
      { h: "Stalemate and armistice" },
      "After a fast-moving first year, the war settled into a long stalemate along a line not far from where it had started. Fighting continued for patches of high ground, often with heavy losses, while negotiators argued in tents. An armistice was signed in July 1953, ending the fighting but not formally the war. The peninsula remains divided today.",
      "Many veterans came home to a country that was not ready to ask about it. There were no great parades. Some found work, married and raised families without ever telling their children much. It was often decades later, at an anniversary or a reunion, that they began to speak.",
      { h: "Telling it now" },
      "Barry’s story ends at a reunion in the 1990s, where a younger relative asks him to describe the cold. He says that he can still feel it in his hands. Then he laughs and says that he has never been so glad to get a cup of tea.",
      "Researchers interested in this war will find unit diaries, nominal rolls and naval logs in national archives, and a growing number of oral history projects. If a relative served, ask them, while you still can, about the small things: the food, the weather, the songs. These are what bring a distant conflict into focus."
    ]
  },
  {
    id: "jungle-green-and-patience",
    war: "malaya",
    kind: "map",
    title: "Jungle Green and Patience",
    name: "Corporal David Ellery (fictional)",
    place: "Malaya and northern Borneo",
    period: "1956 to 1966",
    summary: "Long patrols, very little contact and a great deal of mud: the quiet discipline of jungle service in Southeast Asia.",
    body: [
      "For more than a decade after the Second World War, New Zealanders served in Southeast Asia in two connected conflicts that are often overlooked. The first was the Malayan Emergency, an anti-guerrilla campaign that began in 1948 and in which New Zealand forces took part from the mid-1950s. The second was the Borneo Confrontation of the mid-1960s, when New Zealand troops helped defend the newly formed Malaysia against infiltration.",
      "This is a sample story. Corporal David Ellery is fictional, but his routine is drawn from what historians and veterans have described: patrols that lasted days or weeks, carried out in dense rainforest where visibility was measured in metres and the biggest risks were often not human.",
      { h: "Moving quietly" },
      "Jungle patrolling is a skill that depends on silence and patience. David’s section moves in single file, each man watching a different arc of the forest. Hand signals replace speech. They stop often, and they listen. A patrol might see no one for ten days and still be considered a success if it gathered useful information.",
      "The environment is relentless. Leeches, heat, constant dampness, and the sudden violence of tropical storms all take their toll. Feet rot in wet boots. Rations are repetitive. In our story, a packet of boiled sweets becomes a treasured currency, traded for tobacco or an extra tin of fruit.",
      { q: "Nobody tells you the war is mostly walking. Nobody tells you the walking is mostly watching your own feet." },
      { h: "People and places" },
      "The work was not only military. Soldiers in both campaigns often met local villagers, and winning trust was part of the strategy. David’s section is invited to a meal in a village on the edge of the forest. They are given rice and a fish curry that he still remembers sixty years later, and he is embarrassed at how little language he has to say thank you.",
      "In Borneo, helicopters changed the way patrols were supplied, bringing in food and taking out the sick. The aircrew who flew these missions, often in difficult weather, are a part of this story as much as the infantry.",
      { h: "Quiet service" },
      "Many who served in these conflicts say that the work was demanding but low in public profile. There were casualties, but fewer than in earlier wars, and the campaigns did not generate the same public attention. For families, though, the absence was just as real. Letters took weeks, and wives and mothers kept house and farm in the meantime.",
      "David returns home in 1966, brown and thin. His mother says that he looks like a fence post, and then she cries. He sleeps for two days.",
      "For anyone researching a relative’s service in this region, look for battalion diaries, nominal rolls and the photograph collections that many soldiers kept. The photographs are often captioned in pencil on the back, and those captions are gold."
    ]
  },
  {
    id: "welcome-home-late",
    war: "vietnam",
    kind: "portrait",
    title: "Welcome Home, Late",
    name: "Gunner Peter Lowden (fictional)",
    place: "South Vietnam and home",
    period: "1966 to 2008",
    summary: "A veteran’s story is really two stories: the year he served, and the decades it took for the country to say thank you.",
    body: [
      "Between the mid-1960s and early 1970s, New Zealand sent artillery, infantry, engineers, medical teams and other personnel to South Vietnam, alongside larger Australian and American forces. The commitment was always modest in size and always controversial at home, where many people opposed the war and public protest grew steadily.",
      "This is a sample story. Peter Lowden is fictional. We have given him a long arc, because the history of Vietnam veterans in New Zealand cannot be told only through the year or two of service. It has to include what came after.",
      { h: "The service" },
      "Peter is a young gunner on an artillery battery. He is twenty-one, newly married and slightly bewildered by the heat. Much of the work is routine: maintenance, firing on request, moving position, digging in. A good battery, he learns, is one in which everyone does their small job exactly right, over and over, without fuss.",
      "There is humour too. The men keep a stray dog named after a famous rugby fullback, and an argument about the correct way to make tea lasts the whole tour. These details do not diminish the seriousness of the war. They are part of how people carried it.",
      { q: "The hardest part was not over there. The hardest part was the airport when we got back, and the silence." },
      { h: "The return" },
      "Many veterans of this war describe their homecoming in similar terms. There were no crowds. Some were told, by strangers and sometimes by relatives, that they should not have gone. Most had not chosen the policy, only followed orders, and they felt this deeply. Many simply stopped talking about it and returned to their jobs.",
      "Some also carried physical and psychological effects, including exposure to chemical defoliants used in the conflict. For years, veterans’ concerns about their health were met with doubt. It took sustained advocacy, by veterans themselves and their families, to win recognition.",
      { h: "Saying it properly" },
      "In 2008 the New Zealand government formally acknowledged the veterans’ treatment and offered an apology, a step many said was long overdue. In Peter’s story, he attends a ceremony in a small hall. There is a modest lunch and a speech. A younger woman he has never met shakes his hand and says only, “Thank you for your service.” He finds he cannot answer.",
      "This story shows why remembrance is not only about the past. It is also about how a society treats those who served, whether or not it agreed with the cause. Students are often asked to consider the difference between opposing a war and welcoming home the people sent to fight it.",
      "If you are researching Vietnam-era service, personal accounts, unit records and veterans’ association newsletters are valuable. Approach conversations with care: some will want to talk, and some will not, and both choices deserve respect."
    ]
  },
  {
    id: "listening-without-a-rifle",
    war: "peace",
    kind: "medal",
    title: "Listening Without a Rifle",
    name: "Major Helen Tremaine (fictional)",
    place: "A Pacific island",
    period: "1997 to 2003",
    summary: "A peace monitor’s main tools are a notebook, a kettle and the patience to listen.",
    body: [
      "Not every kind of service involves a battle. Since the 1950s, New Zealanders have served as observers, monitors, engineers, medics and trainers in dozens of peacekeeping missions, from the Middle East to Southeast Asia to the Pacific. Their work is rarely dramatic. It is built on trust, and trust is built slowly.",
      "This is a sample story. Major Helen Tremaine is fictional, though her work is closely modelled on what the history of regional peace monitoring tells us. After a long, bitter conflict on a Pacific island, the sides agreed to a ceasefire, and a small, unarmed monitoring team was invited in to help keep it. New Zealand played a leading role in a mission of this kind in the late 1990s, working with partners from other Pacific countries.",
      { h: "Unarmed" },
      "Being unarmed was the whole point. A monitor who carries a rifle is another party to the dispute. A monitor who carries a notebook and a plate of biscuits is someone people can talk to. Helen’s team lives among local communities, in simple houses, eating local food and travelling by small boat and on foot.",
      "Her days are spent in conversation. She listens to chiefs, women’s groups, church leaders and young men who have grown up knowing only conflict. She records what she hears, checks it against other accounts and passes it to the right people. When a rumour starts, she tries to get to the village before it does.",
      { q: "Nobody signs a peace in a meeting room alone. It gets signed a hundred times, over tea, in places no one photographs." },
      { h: "Small victories" },
      "Success in this work is hard to measure. A road reopens. A market runs a day longer than expected. Two groups sit under the same tree. These are not headlines, but they are the daily material of peace. Helen keeps a list of such moments in the back of her notebook and reads it on bad days.",
      "The work is also hard on the people who do it. Long separation from family, isolation and the weight of other people’s grief take a toll. Helen’s husband sends her a recording of their children reading, which she plays quietly each evening before sleep.",
      { h: "Why include these stories" },
      "Remembrance often focuses on wars, and rightly so, but service continues in peacetime. Including peacekeeping in this collection reminds us that New Zealand’s record of service is ongoing, and that those who serve today will become the veterans of tomorrow.",
      "For researchers, many modern missions have well-documented official reports and a growing body of personal accounts. If you know someone who served in a peacekeeping role, ask them about the most ordinary day they remember. It will tell you more than the most dramatic one."
    ]
  }
];
