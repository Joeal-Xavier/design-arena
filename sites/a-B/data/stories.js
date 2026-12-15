/* ==========================================================================
   Kōrero Tuku Iho — all site content lives in this one file.
   To add a story: append an object to SITE.stories (copy an existing one).
   Body blocks:  "plain string"           -> paragraph
                 { h: "Heading" }         -> sub-heading
                 { q: "Quote", by: "…" }  -> pull quote
   Every story here is a SAMPLE with a fictional name.
   ========================================================================== */
window.SITE = {
  name: "Kōrero Tuku Iho",
  tagline: "Stories handed down",

  /* Each war has its own palette: ink (text/links on paper), tint (soft ground),
     deep (dark fill with light text). All pairings checked for AA contrast. */
  wars: [
    { id: "saw", label: "South African War", years: "1899–1902",
      blurb: "Mounted riflemen from a young colony, far from home." },
    { id: "ww1", label: "First World War", years: "1914–1918",
      blurb: "Gallipoli, the Western Front, and the hospitals behind them." },
    { id: "ww2", label: "Second World War", years: "1939–1945",
      blurb: "Desert, mountains and islands, with a country at work at home." },
    { id: "korea", label: "Korea", years: "1950–1953",
      blurb: "Frigates, gunners and a long, cold armistice." },
    { id: "malaya", label: "Malaya and Borneo", years: "1948–1966",
      blurb: "Jungle patrols in the Emergency and Confrontation." },
    { id: "vietnam", label: "Vietnam", years: "1964–1972",
      blurb: "A divisive war, and a difficult homecoming." },
    { id: "peace", label: "Peacekeeping", years: "1950s–today",
      blurb: "Observers and patrols in Sinai, Bosnia, Timor-Leste and beyond." }
  ],

  stories: [
    /*STORIES-START*/
    {
      id: "walter-tennant-veldt",
      title: "The Horse Who Knew the Way Home",
      person: "Walter Tennant (fictional)",
      war: "saw",
      years: "1900–1902",
      role: "Trooper, mounted rifles",
      art: "portrait",
      summary: "A Canterbury farm lad rides out with the mounted riflemen, learns the veldt the hard way, and comes home to a district that has changed.",
      body: [
        "Walter Tennant had never seen a ship until the morning he boarded one. He was twenty-two, raised on a sheep run where the nearest neighbour was an hour's ride away, and he joined the mounted riflemen for a reason he later found hard to explain. It was partly the pay, partly the horses, and partly a feeling that something large was happening somewhere else and he was missing it.",
        "This is a sample story, written to show how a veteran's account might read on this site. Walter is a fictional person. The history around him, though, is real in outline: from 1899 the colony of New Zealand sent contingents of mounted men to the South African War, the first overseas war in which New Zealanders served as a body. More than six thousand went.",
        { h: "The voyage" },
        "The horses suffered most at sea. Walter spent the weeks of the crossing below decks, mucking out stalls, adjusting slings, and talking quietly to a bay gelding that refused to eat for the first fortnight. Men who had boasted about their riding learned that the work of keeping a horse alive on a troopship was nothing like the glory of a parade.",
        "By the time they landed, the mare he had been issued was thinner than he liked, and he spent his first week ashore doing little but feeding her up. An older trooper, a shearer by trade, told him the rule that would stay with him: look after the horse first, yourself second, and the rifle third.",
        { q: "The country was bigger than anything we had been told. You could ride all day and the horizon never seemed to move.", by: "Walter Tennant, sample text, fictional" },
        { h: "Riding the veldt" },
        "The campaign Walter joined was not a war of grand battles. By then the conflict had become a long and wearing series of columns, patrols and pursuits across open country. Mounted riflemen were useful because they could move quickly, scout ahead, and dismount to fight. It was tiring, repetitive work, interrupted by short bursts of danger.",
        "Distances were enormous and water was scarce. Dust got into everything: food, rifles, letters. Some of the worst days he remembered had no fighting in them at all, just heat, thirst and the slow business of watching a horse tire beneath him.",
        "Disease was the great unseen enemy. Many soldiers of that war, from many nations, died not of wounds but of fevers such as enteric. Walter was ill for a month and was lucky. He wrote afterwards of the men who were not.",
        { h: "Coming home" },
        "He returned in 1902 to a district that had carried on without him. Fences had gone up, a new school stood where there had been paddocks, and the community was already talking about how to remember those who had not come back. He found, as many veterans do, that people wanted the story told in a particular way, and that his own memory was more ordinary and more complicated.",
        "He never owned a horse as good as the mare, and he never quite stopped looking at a skyline as though something might be moving on it. He worked the land for the rest of his life. When the local memorial was unveiled, he stood at the back, in a borrowed coat, and left before the speeches ended.",
        "Stories like this matter because they restore the people behind the dates. The South African War is sometimes treated as a prelude to the wars that followed. For the men and women who went, it was the whole of their war, and its lessons about distance, disease and the cost of a distant conflict were learned the hard way.",
        "If you are researching a relative from this period, service files, newspapers of the time and local memorial records are good places to start. Our research page explains how."
      ]
    },
    {
      id: "harriet-voss-hospital-ship",
      title: "Night Shift on the Hospital Ship",
      person: "Harriet Voss (fictional)",
      war: "ww1",
      years: "1915–1916",
      role: "Staff nurse",
      art: "document",
      summary: "A nurse from Otago writes home in careful, cheerful letters, and keeps the harder things for her private notebook.",
      body: [
        "Harriet Voss wrote two kinds of letters. The first kind went to her family in Otago, and they were bright, brief and full of weather. The second kind she wrote at night, in a small notebook, and showed to no one until she was an old woman.",
        "She is a fictional nurse, created for this sample story. Her world, however, was real. During the First World War, New Zealand nurses served in hospitals and on hospital ships in Egypt, in the Mediterranean, in France and in England, caring for wounded and sick soldiers in numbers that overwhelmed the best planning.",
        { h: "Learning the work" },
        "Harriet trained in a city hospital where a bad night meant a full ward and a short-staffed roster. Nothing prepared her for the scale of what came after the landings at Gallipoli in April 1915. Ships arrived with more wounded than beds. Men lay on decks and in corridors. Dressings ran short, then clean water, then time.",
        "She learned to work in a particular rhythm. First she assessed who needed help soonest. Next she did what could be done quickly. Last, and always, she wrote the name and the time on a card, because a record might later be the only thing a family had.",
        { q: "I told them in my letters that the sea was calm. It was, mostly. I did not tell them how quiet the ward went at three in the morning.", by: "Harriet Voss, sample text, fictional" },
        { h: "The long middle of the war" },
        "Most of the war for a nurse was not the dramatic arrival but the long middle: the infections, the slow recoveries, the men who were frightened and showed it only by being unusually polite. She remembered a young corporal who asked her each day what the date was, as though the date might eventually bring good news.",
        "Illness was as much a part of her work as wounds. Dysentery, typhoid and other diseases struck armies in hot, crowded places. Nurses fell ill too. Harriet was sent to rest for a fortnight herself and, to her irritation, spent most of it sleeping.",
        "There were small rules that kept people going. Tea was served at the same time whenever possible. Letters were read aloud for those who could not hold them. The nurses wrote to the families of those who died, and learned that a plain, honest sentence helped more than an elaborate one.",
        { h: "What she kept" },
        "When Harriet returned home she went back to hospital work. She spoke little about the war and said only that she had been busy. Her notebook turned up decades later among her papers, with a pressed leaf inside the cover and a list of names she had never forgotten.",
        "Why include a story like hers? Because the history of war is often told through battles, and the work of care is easy to overlook. Nurses, orderlies, ambulance drivers and volunteers appear in the records in smaller type. Yet without them, many more families would have received worse news.",
        "This is a sample story. In a finished archive, each letter or diary would be transcribed with the permission of the family, described honestly, and set beside the official records, so that readers can see both the public history and the private one."
      ]
    },
    {
      id: "albert-pemberton-tunnels",
      title: "Underneath Arras",
      person: "Albert Pemberton (fictional)",
      war: "ww1",
      years: "1916–1917",
      role: "Tunneller, sapper",
      art: "map",
      summary: "A Wellington miner swaps one kind of dark for another, digging quietly beneath a French town before a spring offensive.",
      body: [
        "Albert Pemberton had been a miner for eleven years before he put on a uniform, and the army found that useful. When the call came for men who knew how to work underground, he stepped forward without thinking much about it. Digging was the one thing he was sure he could do.",
        "Albert is fictional, invented for this sample story. The setting is true to history in broad terms: New Zealand formed a tunnelling company during the First World War, and in early 1917 its members, working alongside British and other colleagues, helped to expand old underground quarries and passages beneath the French town of Arras so that large numbers of soldiers could be assembled out of sight.",
        { h: "A town under the town" },
        "The old chalk quarries beneath Arras had been dug centuries earlier. The soldiers' task was to link them together, supply them with light, water and ventilation, and make them safe enough to house thousands. Albert spent months in the cold, damp chalk, laying rails, shoring up roofs and cutting passages.",
        "The tunnellers gave some of the spaces names, as soldiers do: they borrowed from home, so that the chalk passages were labelled after New Zealand towns and cities. It was a way of keeping a map of home in the dark.",
        { q: "Underground you stop thinking about the weather. You only think about the roof, and whether it is telling you something.", by: "Albert Pemberton, sample text, fictional" },
        { h: "The craft of quiet" },
        "Digging in wartime meant digging quietly. Sound carried through the ground, and the work depended on discipline: soft tools, muffled boots, low voices. Albert found it oddly peaceful, apart from the constant knowledge that what lay above was a battlefield.",
        "There was real danger too. Roofs could fall, air could turn foul, and enemy tunnellers were listening just as carefully. Men worked in short shifts and checked on one another often. Albert made a habit of noticing when a colleague went quiet.",
        { h: "Spring and after" },
        "When the offensive began in April 1917, the men who had waited in the tunnels emerged into daylight in large numbers. The underground preparation had given them surprise. The fighting that followed was costly all the same, and the tunnellers who had made it possible were left to deal with what remained of their work.",
        "Albert came home and did not return to mining. He could not, he said, go back underground for pay. He worked on the wharves and kept a lump of chalk on his windowsill for the rest of his life.",
        "Today, the quarries at Arras can be visited, and a memorial there honours the New Zealanders who worked beneath the town. For families searching their own history, tunnelling company records, unit diaries and personal letters can all help to rebuild a picture of daily life in the dark.",
        "This sample story shows how the site might link a person, a place and a map. In a finished archive, the map slot would hold an authentic historical map, credited and described in words as well as in the image."
      ]
    },
    {
      id: "rewi-hetaraka-italy",
      title: "Mud, Mules and a Mouth Organ",
      person: "Rewi Hetaraka (fictional)",
      war: "ww2",
      years: "1943–1945",
      role: "Driver, divisional supply column",
      art: "medal",
      summary: "A Hawke's Bay driver keeps supplies moving up narrow roads in Italy, and keeps spirits up with a battered mouth organ.",
      body: [
        "Everyone in Rewi Hetaraka's truck knew when a bad stretch of road was coming, because he stopped playing. The mouth organ went back in his pocket, both hands went to the wheel, and the cab went quiet. When the road improved, the tune started again.",
        "Rewi is fictional. This sample story imagines one of the many men whose job was not glamorous and whose work was essential. During the Second World War the New Zealand Division fought through North Africa and then up the length of Italy, and behind every advance stood the drivers, mechanics, cooks, clerks and engineers who kept it fed, fuelled and moving.",
        { h: "Roads that were not roads" },
        "Italy's campaign was fought through mountains and river valleys, in rain, snow and mud. Roads were narrow, often damaged, and sometimes watched from higher ground. A supply driver might make the same journey night after night, with headlights dimmed, trusting memory more than eyesight.",
        "Where trucks could not go, mules sometimes could, and Rewi grew fond of the stubborn animals he met at the end of the road. He learned a few words of Italian from the muleteers, and they learned a few of his, so that conversation was a mixture of both, helped by a great deal of pointing.",
        { q: "Nobody writes songs about the man who delivers the tinned peaches. But try fighting a winter without him.", by: "Rewi Hetaraka, sample text, fictional" },
        { h: "Home across the world" },
        "Letters mattered more than anything. Rewi wrote to his grandmother in te reo Māori and to his sisters in English, and he looked forward to the days when the mail truck arrived with their replies. He was part of a large Māori contribution to the war effort, in the Māori Battalion and in many other roles, and he thought often about the community waiting for him at home.",
        "Communities at home carried their own burden. Farms and marae adjusted, women took on new work, and families waited for telegrams. The war was not only an overseas matter. It reshaped the daily life of small towns across the country.",
        { h: "After the guns" },
        "When the war ended, Rewi drove for some months more, helping with the long, slow business of moving men and equipment towards home. He remembered the first moment he heard church bells in a village without being afraid of them.",
        "Back in Hawke's Bay, he worked as a carrier, then as a mechanic. He kept the mouth organ in a drawer, and it came out at weddings and at funerals. In later years, a grandchild asked him which tune he had played most in Italy. He laughed and said it was whichever one the truck liked.",
        "Stories such as his remind us that wars are made of logistics as much as battles. When you search the records of a family member, look beyond the front line. Supply, repair and transport units have diaries and histories too, and they can fill in the details of an ordinary day.",
        "This is a sample story. A medal is shown in the image slot as a placeholder, though in a real archive it might be a photograph of the actual medals, with a note explaining what each one means."
      ]
    },
    {
      id: "colin-akers-frigate",
      title: "Twelve Thousand Kilometres to Cold Water",
      person: "Colin Akers (fictional)",
      war: "korea",
      years: "1950–1953",
      role: "Stoker, naval frigate",
      art: "map",
      summary: "A Dunedin stoker spends a long Korean winter on a frigate patrolling an unforgiving coast, and learns what boredom and vigilance have in common.",
      body: [
        "In the engine room of a small warship, Colin Akers measured the day by the sound of the machinery. If it hummed, all was well. If the hum changed, everyone below deck looked up at once, whatever they were doing.",
        "Colin is a fictional character in this sample story. The history behind him is real: when war broke out in Korea in June 1950, New Zealand sent naval frigates almost immediately, and later an artillery regiment and other personnel, as part of a United Nations force. New Zealand's contribution was small but sustained.",
        { h: "A cold coast" },
        "The frigates' work was not dramatic most days. They patrolled coastlines, escorted vessels, supported shore operations and helped enforce blockades. Winter on the Korean coast was bitter, with spray freezing on rails and decks, and men in the engine room found themselves, for once, grateful for the heat.",
        "Long periods of routine were punctuated by sudden alerts. Colin learned that the tiredness of waiting was a different kind from the tiredness of work. He read every book on the ship, then began again at the beginning.",
        { q: "We were a long way from the headlines. Our war was a gauge, a valve and a cup of tea at four in the morning.", by: "Colin Akers, sample text, fictional" },
        { h: "The people he met" },
        "In port he met sailors from other navies, and swapped what they could: cigarettes, caps, a few words. He remembered a Canadian cook who made a pie he talked about for the rest of the year, and a local boy who sold him a small painted fan for a few coins. He kept it for the rest of his life.",
        "The war ashore was harsh and often brutal, and the civilians of Korea suffered enormously. Colin saw only a little of that, mostly from a distance, and never forgot the sight of refugees on a distant road.",
        { h: "An uneasy peace" },
        "An armistice was signed in July 1953, but it was a ceasefire rather than a peace treaty, and New Zealand forces remained in the region for some time afterwards. The war's uncertain ending shaped how many veterans came to think about it. It was sometimes called a forgotten war, because it fell between larger conflicts and was less discussed at home.",
        "Colin returned to Dunedin and took a job in a freezing works, where he said the cold held no surprises. He kept in touch with two shipmates for fifty years, meeting each Anzac Day in the same corner of the same hall.",
        "To trace a family member who served in Korea, you might begin with naval service records, ship's logs and the reunion newsletters that veterans' associations often kept. These small publications hold voices and details that official histories leave out.",
        "This sample story uses a map in its image slot. In a finished archive, the map would show the ship's patrol areas, labelled in words so that it works for readers who cannot see the picture."
      ]
    },
    {
      id: "daniel-roper-borneo",
      title: "Three Weeks of Green",
      person: "Daniel Roper (fictional)",
      war: "malaya",
      years: "1964–1966",
      role: "Infantry signaller",
      art: "portrait",
      summary: "A young signaller learns the discipline of jungle patrolling in Borneo, where silence, patience and a dry pair of socks mattered most.",
      body: [
        "On the first day of a Borneo patrol, Daniel Roper learned that the jungle has its own clock. It was dark by early evening, wet most of the time, and loud with insects that fell silent only when something larger was nearby. He was nineteen and had never been so far from a tarseal road.",
        "Daniel is a fictional soldier created for this sample story. The setting is real: from 1948 until 1960, forces from Commonwealth countries, including New Zealand from the mid-1950s, took part in the Malayan Emergency. Later, between 1963 and 1966, New Zealanders served in Borneo during the period known as Confrontation, when Indonesia opposed the formation of Malaysia.",
        { h: "Learning to move" },
        "Patrolling in the jungle was slow. A good day might cover only a few kilometres. Soldiers moved in single file, spaced carefully, watching the ground as much as the trees. Hand signals replaced speech. A cracked twig could ruin an hour's careful work.",
        "As a signaller, Daniel carried a heavy radio and a quiet sense of responsibility. If the set failed, the patrol was out of touch. He learned to keep it dry above all else, wrapping it in layers of plastic and checking it every night by feel.",
        { q: "You learn what silence is made of. There are about forty different sounds in it, and you need to know all of them.", by: "Daniel Roper, sample text, fictional" },
        { h: "Small comforts" },
        "Small things mattered. A dry pair of socks at the end of the day was a luxury. A hot drink was a celebration. Soldiers shared what they had and learned to read each other's moods without conversation. Local communities, including the people of the Borneo interior, were often helpful and generous, and Daniel remembered the kindness of a village headman who shared rice and tea.",
        "Illness was constant. Leeches, rashes and fevers were part of daily life, and the medic became everyone's favourite person. Daniel kept a small notebook where he wrote down only the date and the weather, and after some weeks that was all he could manage.",
        { h: "Quiet service" },
        "Compared with the world wars, these conflicts were smaller, and often less visible at home. Veterans sometimes felt that their service had passed with little notice. Many of them have since come together to share their stories, and historians have begun recording them.",
        "When Daniel returned to New Zealand he took up a trade, married, and rarely mentioned Borneo. Years later, his daughter found his notebook and asked him what the weather had really been like. He thought for a while and said: green, mostly.",
        "If you have a family member who served in Malaya or Borneo, service records, regimental histories and local veteran associations can help. Photographs often survive in family albums, and may be the best record of daily life there.",
        "This is a sample story. The portrait in the image slot is a placeholder, drawn for this design preview, and does not depict any real person."
      ]
    },
    {
      id: "graham-lowe-homecoming",
      title: "The Quiet Return",
      person: "Graham Lowe (fictional)",
      war: "vietnam",
      years: "1968–1969",
      role: "Gunner, artillery battery",
      art: "document",
      summary: "A Waikato gunner comes home from Vietnam to a country that is arguing about the war, and finds that being listened to is harder than being heard.",
      body: [
        "Graham Lowe stepped off the plane in a borrowed jacket, carrying a bag that held very little. He had expected, he later said, either a welcome or a protest. What he got was neither. Nobody at the airport paid him much attention at all.",
        "Graham is fictional, created for this sample story. His story touches on a real and sensitive part of New Zealand's history. From the mid-1960s, New Zealand contributed troops, including artillery batteries, medical teams and engineers, to the war in Vietnam, in support of allies. The war was deeply divisive at home, and public debate was passionate.",
        { h: "Serving" },
        "Graham's work was with the guns. An artillery battery lives by routine and precision: calculating, loading, firing, cleaning, repeating. He remembered the work more than the war. The rhythm of it, the shouted figures, the heat and the endless dust.",
        "Soldiers there came from different backgrounds and had different views about why they were there. Some had long careers in the regular army; others had joined more recently. Graham used to say that arguments about politics ended quickly when the work started.",
        { q: "The hardest part was not what happened over there. It was that nobody back home knew what to ask, and I did not know what to say.", by: "Graham Lowe, sample text, fictional" },
        { h: "Home" },
        "The mood in New Zealand had changed while he was away. Public protest against the war had grown, and some veterans found that their service was met with criticism, indifference or awkward silence. It would be wrong to claim that all returning soldiers had the same experience, but many described a feeling of being unseen.",
        "Veterans of that war also faced long-term effects. Exposure to chemical defoliants became a major concern, and years of campaigning followed before the government formally acknowledged the issue. Many also lived with the lasting effects of stress and trauma, often without support.",
        "Graham returned to work on a dairy farm. He kept to himself for years. It was a neighbour, himself a veteran of an earlier war, who first sat with him in silence and, over time, helped him to talk.",
        { h: "Recognition" },
        "In later decades, attitudes shifted. Public understanding grew that the people who served had often done so at the direction of their government, and that they deserved care and acknowledgement whatever one thought of the war. In 2008, the government formally apologised to Vietnam veterans and their families for the way they had been treated on their return.",
        "Graham attended a welcome-home parade, many years late, and said afterwards that it was less about the march than about the people standing on the pavement. Someone had finally looked up.",
        "This sample story shows how the site can handle a contested subject: by letting individuals speak, giving context, and avoiding easy verdicts. A document is shown in the image slot as a placeholder for a real letter or discharge paper, to be added with permission."
      ]
    },
    {
      id: "mere-collins-timor",
      title: "Blue Beret, Red Dust",
      person: "Mere Collins (fictional)",
      war: "peace",
      years: "1999–2002",
      role: "Medic, peacekeeping force",
      art: "portrait",
      summary: "A medic from Tauranga spends a hot, uncertain year helping to keep a fragile peace, and finds that the job is mostly listening.",
      body: [
        "Mere Collins remembered the dust first. It was red, fine and everywhere: in the boots, in the tea, in the folds of the medical forms she filled out each evening under a hanging lamp. She was twenty-six, and it was her first deployment.",
        "Mere is a fictional person invented for this sample story. The background is real. New Zealand has contributed to peacekeeping for decades, in places including Sinai, Bosnia, Cambodia, Bougainville and Timor-Leste. In late 1999, following unrest after a vote on independence in East Timor, an international force, including a significant New Zealand contingent, deployed to restore security.",
        { h: "A different kind of mission" },
        "Peacekeeping is not the same as war. The aim is to keep people safe and to give a fragile agreement time to hold. It requires patience, tact and restraint. Soldiers who have trained for combat are asked to talk, observe, escort and wait, often with limited authority and a great deal of responsibility.",
        "Mere's days were varied. She treated minor injuries, ran clinics for local communities, and sometimes travelled long distances over rough roads to reach isolated villages. Many patients had gone without care for a long time, and some of the conditions she saw were easily treatable, if only someone had been there.",
        { q: "I trained for emergencies. What I mostly did was listen, and hand out antibiotics, and listen some more.", by: "Mere Collins, sample text, fictional" },
        { h: "People first" },
        "She learned a few words of the local language and kept a small notebook of phrases. A smile helped, she found, and so did sitting down. Children gathered whenever the medical team arrived, and she often had a crowd of small helpers who wanted to carry her bag.",
        "There were frightening moments, and the uncertainty of the situation was a constant background. But what Mere remembered most were the ordinary encounters: a grandmother who insisted on giving her a woven cloth, a teenager who wanted to learn first aid, a village meeting held under a tree.",
        { h: "Coming back" },
        "Returning home was strangely hard. The pace was fast, supermarkets were overwhelming and the ordinary complaints of daily life seemed distant. She spent a few weeks adjusting. Her unit held debriefs, and she was glad of them.",
        "Peacekeeping veterans often say their work is less visible than other forms of service, because success looks like nothing happening. A quiet week is the result they hoped for. Yet the risks are genuine, and some New Zealanders have lost their lives in such missions.",
        "Mere later trained as a nurse practitioner and worked in a rural clinic. She kept her blue beret in a drawer, along with the woven cloth, and sometimes showed it to students who asked why she had chosen to serve.",
        "This is a sample story. In a finished archive, contemporary stories like this one would be collected with consent, since the people involved are often still living, and their privacy and wishes come first."
      ]
    }
    /*STORIES-END*/
  ]
};
