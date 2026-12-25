// The lessons, as data. Each one starts from a puzzle, lets you guess, then lets you try it, and only then names what you saw.
// Kinds: say (a thought), headline (the puzzle), guess (the facts, a question about them on the same screen; every answer is kept, none is wrong yet), lab (something to change and watch;
// the labs are in labs.js), name (what you saw, then what it's called), pick (one answer fits; the others lead to it),
// every (tap them all), chain (put causes in order), front (a page of headlines, each opened after you've explained it),
// explain (say it aloud in plain words, then compare), end.
// `ideas` and `paper` are what the notebook gathers once the lesson is done. `book` is where to read more in Basic Economics;
// `sources` are the studies the lesson mentions, and others worth reading after it. A lesson without new ideas has an empty `ideas`.
const Lessons = (() => {
  const say = (title, text) => ({ kind: "say", title, text });
  const headline = (paper, text) => ({ kind: "headline", paper, text });
  const guess = (facts, ask, ...options) => ({ kind: "guess", facts, ask, options });
  // The same, with the squares of a lab drawn between the facts and the question.
  const drawn = (table, step) => ({ ...step, table });
  const lab = (lab, ask, text) => ({ kind: "lab", lab, ask, text });
  const name = (saw, word, text) => ({ kind: "name", saw, word, text });
  // Each other answer comes with the question that leads away from it.
  const pick = (ask, right, text, ...others) => ({ kind: "pick", ask, right, text, others });
  const every = (ask, items, text) => ({ kind: "every", ask, items, text });
  // links: [cause, the question to ask when it's due]; others: [doesn't belong, why]
  const chain = (ask, links, text, ...others) => ({ kind: "chain", ask, links, text, others });
  const explain = (paper, ask, text) => ({ kind: "explain", paper, ask, text });
  const front = (ask, items, text) => ({ kind: "front", ask, items, text });
  const end = (title, text, paper) => ({ kind: "end", title, text, paper });

  const PAPERS = [
    "Free concert in the park this Saturday",
    "Frost in Brazil. Tea drinkers pay more",
    "City caps rents. Queue for flats grows",
    "Farmers pour milk away as shop prices stay high",
    "Same loaf costs double at the corner shop",
    "Minister wants safer cars, whatever the price",
    "Rain ruins wheat. Bakers blamed for dear bread"
  ];

  const list = [
    { title: "What did it cost?", about: "six fields and a free concert", book: "What is economics?",
      sources: [["Eisenhower, 1953: what a bomber costs", "https://www.presidency.ucsb.edu/documents/address-the-chance-for-peace-delivered-before-the-american-society-newspaper-editors"],
        ["Bastiat, 1850: the broken window", "https://www.econlib.org/book-chapters/chapter-chapter-1-what-is-seen-and-what-is-not-seen/"],
        ["What a year of college really costs", "https://www.econlib.org/library/Enc/OpportunityCost.html"]],
      paper: PAPERS[0],
      ideas: [["scarcity", "There isn't enough for everything people would like, so somebody has to choose."], ["cost", "The best thing you give up to get something else. Money is one way of counting it."]],
      steps: [
      say("There is nothing to memorise.", "You'll get something to play with, and a question. If you can say what happened in your own words, you know it."),
      headline(PAPERS[0], "Free to walk in. So what did it cost? Hold on to that question."),
      guess("A village of 40 people has six fields. Each gives bread for 10 people or shirts for 10 people.", "Can everyone have both?", "yes, with the right mix", "no, whatever they plant", "I'd have to try it"),
      lab("fields", "Tap fields to change them. Can you get bread and shirts to all 40 people?", "However you shuffle them, somebody goes without."),
      pick("There's bread for all 40 people, and you turn one wheat field into cotton. What do those ten shirts cost?", "bread for ten people", "No coin changed hands, and the shirts still weren't free.",
        ["the seed and the work", "Wheat takes seed and work as well. What do you get less of now?"], ["nothing, it's their own land", "Nobody paid rent, true. What does the village no longer have?"]),
      name("The bread you gave up to get the shirts.", "cost", "The best thing you give up to get something else. Money is one way of counting it."),
      pick("Now give the village twice the fields. Can it stop choosing?", "no, it will want other things too", "Enough bread and shirts, and now there's a school to build, and an orchard, and a day off.",
        ["yes, there's enough of everything", "Enough bread and shirts, yes. Is that all anyone would ever like to have?"]),
      name("More to do with the land than there is land, even in a rich village.", "scarcity", "It doesn't mean rare, or a crisis. It means somebody has to choose."),
      every("It isn't only land. Tap everything steel could become.", ["a bridge", "an ambulance", "a million tins", "the strings of a piano"], "Every one of them is a reason the others may have to wait."),
      chain("A city has steel for one big job this year, and builds a bridge. What did it cost?", [["the bridge takes the steel", "What happens to the steel first?"], ["none is left for other big jobs", "The steel is in the bridge. What does that mean for the rest?"], ["the school waits for its new roof", "What was next in line for the steel?"]],
        "The bill is in money. The cost is the roof.", ["everyone gets more steel", "Does building a bridge make steel, or use it?"]),
      explain(PAPERS[0], "Say it aloud, as you would to a friend: what did the concert cost?", "Something like: the stage, the crew's Saturday and the park could all have been used for something else. The best of those things is the cost. Free to walk in isn't free to make."),
      end("Not enough, and other uses for all of it.", "So who decides which use wins? Often nobody does. Next time, a puzzle that crosses an ocean:", PAPERS[1])
    ] },

    { title: "News from far away", about: "a frost, five cups and a pot of tea", book: "Prices and markets",
      paper: PAPERS[1],
      sources: [["The frost of 1975: a US report", "https://www.gao.gov/assets/id-77-54.pdf"]],
      ideas: [["price", "News, put into a number: how much there is, and how much other people want it."], ["incentive", "A reason to act. One high price tells drinkers to use less and growers to grow more."]],
      steps: [
      pick("A baker leaves to open a café. What did the café cost, besides money?", "the bread that baker would have baked", "The same thing you saw in the fields.",
        ["nothing besides money", "What was the baker doing before?"]),
      headline(PAPERS[1], "The frost didn't touch a single tea plant. So why would tea drinkers pay?"),
      guess("Start with the coffee. After the frost there are beans for five cups, and ten people would like one. The numbers in these experiments are made up.", "Who will end up with the five cups?", "whoever gets there first", "whoever wants one most", "someone has to decide"),
      lab("coffee", "Change the price until the cups go round.", "Nobody was told to drink less. Five people looked at the price and did without."),
      pick("Which of those ten people had to hear about the frost for that to work?", "none of them", "The price was all they needed to know.",
        ["all ten of them", "Did anyone in your market read a weather report?"], ["the ones who went without", "What did they look at before they decided?"]),
      name("A frost happened far away, and strangers used less coffee without knowing why.", "price", "News, put into a number: how much there is, and how much other people want it."),
      pick("Did the five cups go to the five people who wanted them most?", "not always, a thin purse counts too", "A price hears what people will pay. That's wanting and having money, both. Keep the objection; it comes back.",
        ["yes, they paid the most", "Suppose one of the others would love a cup, and has only €4 to spend."]),
      pick("The café put its price up. Did the café make coffee scarcer?", "no, the frost did", "The price brought the news. It didn't make it.",
        ["yes, coffee was cheaper before", "Suppose it had kept the old price. Would there be more beans?"]),
      pick("A coffee farmer in Vietnam sees the same high price. What does it say there?", "pick every bean, and plant more", "Use less, says the price here. Grow more, it says there. One number, both messages.",
        ["sell less", "Each sack now brings in more than last year. Would you leave beans on the tree?"]),
      name("The same number got drinkers to use less and farmers to grow more.", "incentive", "A reason to act. Nobody has to be told, or be kind, for it to work."),
      chain("Now follow the frost all the way to the tea.", [["frost kills coffee plants", "Where does it begin?"], ["coffee costs more", "Fewer beans. What do coffee drinkers see?"], ["some people switch to tea", "What would you do if coffee got dear?"], ["more people want the same tea", "They've switched. What does the tea shop notice?"], ["tea costs more", "Same tea, more people. How does it end?"]],
        "An ocean away, and nobody passed the message on.", ["the tea plants freeze too", "The frost never reached them. What did reach the tea drinkers?"]),
      say("Is it that tidy in life?", "Not quite. After a real frost in Brazil in 1975, the price of coffee beans rose about sixfold in two years, and people were surprisingly slow to drink less. The direction held. How fast, and how far, is harder to say."),
      explain(PAPERS[1], "Tell a friend who drinks only tea why their cup got dearer.", "Something like: there was less coffee, so its price rose, so some coffee drinkers came over to tea. Now more people want the same tea. If your version works without the word price, even better."),
      end("A price is news.", "So what happens if someone doesn't like the news, and forbids it? Next time:", PAPERS[2])
    ] },

    { title: "A price that can't rise", about: "ten people looking for a flat", book: "Price controls",
      sources: [["The San Francisco study", "https://www.nber.org/papers/w24181"]],
      paper: PAPERS[2],
      ideas: [["price ceiling", "A legal limit on how high a price may go. It bites only when it's below what people would have agreed on."], ["shortage", "At this price, more people want it than can have it. It can happen without a single thing disappearing."]],
      steps: [
      pick("Bad weather, and half the usual apples. What does the higher price do?", "gets some people to buy something else", "And tells anyone with apples in store to bring them out.",
        ["causes the bad harvest", "Which came first?"], ["brings back the lost apples", "It might get more grown next year. What about today?"]),
      headline(PAPERS[2], "The cap was meant to help people find a home. Why would the queue grow?"),
      guess("Ten people are looking for a flat. At €800 a month, five of them want one, and five flats are to let. Now the town caps rent at €500. For that, one owner would sooner sell, and one would sooner have an office.", "How many of the ten people will find a flat?", "more than five people", "five people, as before", "fewer than five people"),
      lab("rent", "Lower the rent to €500, and watch each flat.", "Eight people now want one, and three flats are to let. No flat is gone, but two have another use."),
      name("Eight people, three flats, and a price that isn't allowed to say so.", "shortage", "At this price, more people want it than can have it."),
      pick("The next town caps rents too. No flat is sold or made an office, and nobody moves in. Still there aren't enough. Why?", "at a low rent, people take more room", "A couple keep the spare room, a son moves out early. The same homes, spread over fewer people.",
        ["some flats have gone", "Not here, every one is still to let. What does a low rent do to the people?"], ["more people live there", "Nobody moved in. What about how much space each one takes?"]),
      every("Price can't choose who gets the flat. Tap what might choose instead.", ["who queued longest", "who the landlord likes", "who knows somebody", "who pays a little on the side"], "The choosing never stopped. It only stopped being about price."),
      pick("Forty people want your flat at the capped rent, and the paint is peeling. Do you need to repaint?", "not to find a tenant", "So the rent stays put and the flat gets worse. That's a price rise of a quieter kind.",
        ["yes, or nobody will come", "Forty are waiting. How many would leave over paint?"]),
      name("A limit set below the price people would have agreed on.", "price ceiling", "Set it above that price, and nothing happens at all."),
      say("Did it help anyone?", "Yes. In a study of San Francisco, tenants with capped rents were more likely to stay in their homes. The owners affected also let 15% fewer homes, which by the authors' estimate raised rents across the city by 5%. How to weigh the two is up to you."),
      chain("Follow the cap from the town hall to the paint.", [["rent is capped at €500", "Where does it begin?"], ["letting a flat pays less", "What does the cap change for an owner?"], ["fewer flats are to let", "It pays less. What do some owners do?"], ["the queue grows", "Fewer flats, more people looking. What do you see in the street?"], ["owners can skip the painting", "With a queue at the door, what no longer matters?"]],
        "Nobody in that chain meant any harm.", ["builders hurry to build more", "Would you build something to let, just as it began to pay less?"]),
      explain(PAPERS[2], "Say it aloud: why did the queue grow, when the cap was meant to help?", "Something like: at the lower rent more people looked for a flat, and fewer owners offered one. The gap between them is the queue. The cap changed the price. It didn't add a home."),
      end("You can forbid the number, not the news.", "So what if a price isn't allowed to fall? Next time:", PAPERS[3])
    ] },

    { title: "A price that can't fall", about: "eight cans of milk and two buyers", book: "Price controls",
      paper: PAPERS[3],
      sources: [["Minimum wages: jobs lost, a review", "https://www.nber.org/papers/w28388"], ["Minimum wages: few lost, a study", "https://www.nber.org/papers/w25434"]],
      ideas: [["surplus", "At this price, there's more than anyone will buy. It's about the price, not about need."], ["price floor", "A legal limit on how low a price may go. It bites only when it's above what people would have agreed on."]],
      steps: [
      pick("It pours, and umbrellas may not cost more than on a dry day. What do you find at the shop?", "an empty shelf and people asking", "A shortage. The price wasn't allowed to say it was raining.",
        ["umbrellas for everyone", "The price stayed low. Did that make more umbrellas?"]),
      headline(PAPERS[3], "Too much milk and dear milk, on the same day. How can both be true?"),
      guess("Milk costs €5 a can. Five of ten families buy a can, and the farmers fill five cans. They can hardly live on that, so a law says at least €8 a can. For that, they'd gladly keep more cows.", "How many cans will be sold?", "more than five cans", "five cans, as before", "fewer than five cans"),
      lab("milk", "Raise the price to €8 a can and watch both rows.", "Eight cans for sale, and two families buying. Together the farmers used to take in €25. Now it's €16."),
      pick("Fewer cans are sold. So why would farmers fill more of them?", "at €8 a can, one more cow looks worth keeping", "The price still brings news, but this time it's wrong. And as long as somebody pays for the extra cans, it stays wrong.",
        ["the cows give more by themselves", "Who decides how many cows to keep?"], ["farmers like waste", "What did the price tell them, before anyone poured anything away?"]),
      name("Six cans over, and a price that isn't allowed to fall.", "surplus", "At this price, there's more than anyone will buy. The family next door may still be short of milk."),
      pick("No law, and six cans left at closing time. What would the seller do?", "ask less for them", "And a lower price would tell families to drink more, and farmers to keep fewer cows.",
        ["pour them away", "Before that. What would you try first, if you were allowed to?"]),
      name("A limit set above the price people would have agreed on.", "price floor", "The ceiling's mirror image. Set it below that price, and nothing happens at all."),
      every("Somebody has to do something with the extra. Tap what governments have tried with food left over like this.", ["buy it and store it", "sell it cheaply abroad", "pay farmers to produce less", "destroy it"], "All four have been done, and somebody paid for each."),
      pick("An hour of work has a price too. If a law lifts it, who might be left over?", "someone whose work is worth less than that to an employer", "Often someone young, with no experience yet. Those who keep their jobs earn more.",
        ["nobody, everyone earns more", "Would every shop keep every helper at any wage?"]),
      say("Is that what minimum wages do?", "The book says yes. The evidence is argued over: one review finds that most American studies show jobs lost, while a study of 138 increases found the number of low-paid jobs all but unchanged. How high the floor is, and how many employers there are to choose from, both matter. More in level 3."),
      chain("Follow the law to the ditch where the milk ends up.", [["no can may sell below €8", "Where does it begin?"], ["each can promises more money", "What does the law change for a farmer?"], ["farmers keep more cows", "It promises more. What would you do on a farm?"], ["there's more milk than buyers", "More cows. What do you see at the dairy?"], ["the rest is poured away", "Nobody buys it, and it can't be sold for less. What's left to do?"]],
        "Every step made sense to whoever took it.", ["families drink more milk", "At €8 a can? Look again at what they did in your market."]),
      explain(PAPERS[3], "Tell a friend how there can be too much milk while milk is dear.", "Something like: the price is held up by law. At that price farmers fill more cans and families buy fewer, so some is left over, and nobody may sell it for less. It's dear because it can't fall, and left over for the same reason."),
      end("A ceiling leaves people wanting. A floor leaves things over.", "Both begin with a price that somebody found unfair. Next time, a price that looks unfair with no law at all:", PAPERS[4])
    ] },

    { title: "The same thing, two prices", about: "one loaf, two shops", book: "An overview of prices",
      sources: [["Do the poor pay more for food? A report", "https://www.ers.usda.gov/webdocs/publications/40816/32372_aer759.pdf"],
        ["When Wal-Mart came to town: a study", "https://ideas.repec.org/a/eee/juecon/v58y2005i2p203-229.html"]],
      paper: PAPERS[4],
      ideas: [["fixed cost", "A cost that stays the same however much you sell. More sales spread it thinner."], ["competition", "Somewhere else to go. It keeps a price down without anyone being told to."]],
      steps: [
      pick("A town guarantees a high price for apples. What will be in the barns by spring?", "apples nobody bought", "A surplus, held up by a floor.",
        ["nothing, they'd sell out", "At a high price, do people buy more apples or fewer?"]),
      headline(PAPERS[4], "Same bakery, same loaf. Is the corner shop greedy?"),
      guess("Two shops buy the same loaf for €1, and each spends €100 a day on rent and wages. The one on a quiet corner sells 50 loaves a day. The one on the square sells 200 loaves.", "Which could sell a loaf for €2 without losing money?", "both of them", "only the one on the square", "neither"),
      lab("shop", "The corner shop. Sell up to 200 loaves a day, and watch what each has to cost.", "Same loaf, same rent. Now 200 loaves share it instead of 50 loaves."),
      name("Rent and wages were €100 a day, whether the shop sold 50 loaves or 200 loaves.", "fixed cost", "A cost that stays the same however much you sell. More sales spread it thinner."),
      pick("So what was the corner shop's higher price telling you?", "what it takes to sell a loaf there", "If greed set prices, a loaf would cost a thousand euros. Everyone would like to charge more. Something stops them.",
        ["its owner is greedier", "Would the other owner turn down more money, if customers would pay it?"], ["its loaf is better", "Same bakery, same loaf."]),
      pick("The shop on the square gets by on €1.50 a loaf. What stops it from charging €5?", "people would buy their bread elsewhere", "The owner's kindness never came into it.",
        ["the law", "There's no ceiling in this town. If you saw €5 on the shelf, what would you do?"], ["the owner's conscience", "Perhaps. And if the owner had none?"]),
      name("Nobody forbade the high price. People could simply walk away from it.", "competition", "Somewhere else to go. It works even on the greedy."),
      pick("Midnight. One shop is open, and a loaf costs €4. Is it the same loaf as at noon?", "not quite, it's a loaf at midnight", "Someone stayed up to sell it. The same thing at another hour or in another place is, in a way, another thing.",
        ["yes, it's only a loaf", "At midnight, how would you get the one from noon?"]),
      every("Water costs double at the station. Tap everything that might be behind it.", ["dearer rent", "fewer customers a day", "more theft", "no other shop"], "Three of these make each bottle dearer to sell. The fourth is competition gone missing. The price alone can't tell you which."),
      chain("Now follow the corner shop's loaf.", [["few people live nearby", "Where does it begin?"], ["the shop sells few loaves", "Few neighbours. What does the shop notice?"], ["each loaf carries more of the rent", "The rent hasn't changed. Who shares it?"], ["the loaf costs more", "How does that show on the shelf?"]],
        "Those who can't get to the square pay it. Nobody has to be wicked for that to be hard on them.", ["the bakery charges the shop more", "Both paid €1 for the loaf. What differs after that?"]),
      explain(PAPERS[4], "Tell a neighbour who is angry with the corner shop.", "Something like: the loaf costs both shops the same, and so does the rent. The corner shop has fewer customers to share it, so each loaf carries more. If it charged much more than that, the walk to the square would be worth it."),
      end("Before you ask who's greedy, ask what it costs.", "And ask where else people could go. Next time, something nobody dares put a price on:", PAPERS[5])
    ] },

    { title: "A little more, a little less", about: "eight million euros to save lives", book: "An overview of prices",
      sources: [["500 ways to save lives, and their cost", "https://pubmed.ncbi.nlm.nih.gov/7604170/"],
        ["Water, diamonds and the margin", "https://www.econlib.org/library/Enc/Marginalism.html"],
        ["Do seat belts make drivers careless?", "https://www.chicagobooth.edu/review/sam-peltzman-thinks-you-should-belt"],
        ["A later study: no sign of it", "https://hls.harvard.edu/bibliography/the-effects-of-mandatory-seat-belt-laws-on-driving-behavior-and-traffic-fatalities"]],
      paper: PAPERS[5],
      ideas: [["the margin", "The next bit: one more, or one less. Most choices are made here, not between all and nothing."], ["trade-off", "A bit less of one thing for a bit more of another."]],
      steps: [
      pick("One petrol station on a long desert road, and its price is high. What's missing?", "a second station", "Competition. A second station would do more than a kinder owner.",
        ["a kinder owner", "And when the station is sold to someone else?"]),
      headline(PAPERS[5], "Everyone nods. So why does nobody build such a car?"),
      drawn("lives", guess("Leave cars for a moment. You have €8 million to save lives.", "Where should the €8 million go?", "all of it on roads", "most of it on roads", "half and half")),
      lab("lives", "It's all on roads now. Move €1 million at a time and find the most lives.", "Half and half saves 52 lives. All of it on roads saved 31 lives."),
      pick("How did you know when to stop?", "moving one more saved fewer", "You never asked whether roads matter more than ambulances. You asked about the next million euros.",
        ["both had the same, and that's fair", "Try to picture other numbers. Would half and half still be best?"]),
      name("What counted was what the next million euros would do.", "the margin", "One more, or one less. Most choices are made here, not between all and nothing."),
      pick("Which is worth more to you, a glass of water or a diamond?", "it depends how much water I have", "In a desert, the first glass beats any diamond. At home, the tenth glass goes to the plants.",
        ["water, I'd die without it", "How much would you pay for one more glass right now?"], ["the diamond", "After three days in a desert?"]),
      pick("Petrol gets dear. People need it to get to work. Will they use less?", "a little less, here and there", "One shares a lift, one skips a trip, one picks a smaller car next year. Nobody gave up driving.",
        ["no, they need it", "Do they need every single trip?"]),
      name("A need looked fixed, and then everybody found a little to trim.", "trade-off", "A bit less of one thing for a bit more of another. Look for one whenever somebody says there's only one way."),
      every("Tap everything that would mean fewer people hurt by cars.", ["a top speed of 20 km/h", "a metre of foam all round", "an hour's inspection every morning", "leaving the car at home"], "All of it works, and hardly anyone wants it. We do put a price on safety. We just don't like to say so."),
      chain("The minister gets the law. Follow it.", [["every new car must be as safe as can be", "Where does it begin?"], ["new cars cost far more", "What does the last bit of safety do to the price?"], ["some people keep their old car", "They've seen the new price. What do some do?"], ["more old cars stay on the road", "They keep them. What do you see on the road?"], ["some miss out on a safer car", "Newer cars protect better. What does that mean for those drivers?"]],
        "Whether that outweighs the good is a matter of how much. That's the question to ask.", ["everyone buys the safest car", "At any price? What would you do with your old one?"]),
      explain(PAPERS[5], "Answer the minister, politely and in plain words.", "Something like: the first bit of safety is usually cheap and saves many. The last bit can cost a fortune and save few, when the same money might save more people somewhere else. So how much safer, and instead of what?"),
      end("Not whether, but how much.", "That was the last new idea for now. Next time there's nothing new, only a newspaper:", PAPERS[6])
    ] },

    { title: "Look back: a front page", about: "nothing new, and a whole newspaper", book: "An overview of prices",
      sources: [["Adam Smith: why dealers get the blame", "https://www.marxists.org/reference/archive/smith-adam/works/wealth-of-nations/book04/ch05-2.htm"],
        ["Hayek, 1945: how prices carry news", "https://www.econlib.org/library/Essays/hykKnw.html"],
        ["Russia, 2010: a drought and a ban", "https://archive.globalpolicy.org/world-hunger/emergency-food-relief-system/50407-the-impact-of-russias-2010-grain-export-ban.html"],
        ["Food or cash? Prices in Mexican villages", "https://www.newyorkfed.org/medialibrary/media/research/staff_reports/sr735.pdf"]],
      paper: PAPERS[6], ideas: [],
      steps: [
      say("Nothing new today.", "Only a newspaper. You've met every idea on its front page."),
      headline(PAPERS[6], "Ten families, wheat for a handful of loaves, and an angry crowd outside the bakery."),
      guess("Ten families and about five loaves, one loaf more if bread pays well, fewer if it doesn't. You're the mayor, and you set the price.", "Is there a price at which nobody goes without?", "yes, a low one", "yes, a high one", "no"),
      lab("bread", "Try at least four prices. Which would you choose?", "Low, and people go without at the counter. High, and they go without at home. A price decides who, and how many loaves there are. It can't bring back the wheat."),
      pick("The baker put the price up the day after the rain. Who made bread dear?", "the rain", "The baker passed the news on. It's an unpopular job.",
        ["the baker", "Suppose the old price had stayed. Would there be more wheat?"]),
      chain("Follow the rain.", [["rain ruins the wheat", "Where does it begin?"], ["there's less flour to go round", "No wheat. What does the mill notice?"], ["flour costs more", "Less of it, and as many bakers. What do they see?"], ["bread costs more", "The baker pays more for flour. What happens next?"], ["some people eat rice instead", "What do you do when bread gets dear?"]],
        "And rice drinks in the news next, like the tea.", ["bakers turn greedy that week", "Were they less greedy the week before?"]),
      front("The rest of the page. Explain each one aloud, then tap it.", [
        ["Buses free from Monday", "Free to ride. The drivers and the fuel could have been used for something else, and somebody pays for them."],
        ["Coffee jumps. Growers plant more", "The price carried the news, and gave them a reason to act on it."],
        ["Rents capped again. Students sleep on sofas", "A ceiling below the agreed price: more people looking, fewer flats to let."],
        ["Butter mountain grows again", "A floor above the agreed price: more made, less bought, and it can't be sold for less."],
        ["Late bridge: is it worth finishing?", "Forget what's been spent. What will the next million euros do here, and what would it do elsewhere?"]
      ], "Real headlines can have other causes too. These are the first to look for."),
      explain(PAPERS[6], "The crowd is still outside. What would you tell them?", "Something like: there's less wheat, whatever anyone charges. The price is how we find out, and it gets some of us to eat something else. If you're worried about those who can't pay, so am I. Many economists would sooner help them buy bread than hold the price down. What would you do?"),
      explain("Any headline from today", "Now a real one. Find what was given up, what a price is saying, or who goes without.", "Nobody can check this one but you. If you got stuck, good: now you know which idea to play with again. The notebook has all twelve."),
      end("You can read a front page.", "That's level 1. Next come businesses: why great ones disappear, and what a profit is for. Until then, there's a newspaper every day.")
    ] }
  ];

  // The levels after this one: [name, the book's part]. Not written yet.
  const later = [["businesses", "Industry and commerce"], ["work and pay", "Work and pay"], ["time and risk", "Time and risk"], ["a whole country", "The national economy"], ["the world", "The international economy"], ["myths and values", "Special economic issues"]];
  return { list, later };
})();
if (typeof module !== "undefined") module.exports = Lessons;
