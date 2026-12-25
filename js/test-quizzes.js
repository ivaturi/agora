// The tests that put lessons together: one after every third lesson, on everything so far, and one at the end of the level.
// Each is a set of three, like the lesson quizzes: look, try, explain. Every question needs more than one lesson, or a new place to use one.
const TestQuizzes = (() => {
  const { pick, chain, explore, drawn, explain } = Questions;

  const upTo = {
    // Lessons 1 to 3: six questions each
    3: [[
      pick("You inherit a shop and open a bakery in it. What does using the shop cost you?", "the rent somebody else would pay me for it", "You're your own tenant. The rent you turn down is what you pay.",
        ["nothing, it's mine", "Someone offers to rent it tomorrow. What are you turning down?"], ["what my aunt once paid for it", "That money is long gone. What could the shop bring in today?"]),
      pick("You've paid €20 for a film, and after half an hour it's dreadful. What does it cost to stay?", "the rest of the evening", "The €20 is gone either way. Only the evening is still yours to spend.",
        ["the €20", "Do you get it back by leaving, or by staying?"], ["nothing, it's paid for", "What else could you do with the next hour?"]),
      pick("Free tickets, after four hours in a queue. Who paid the most for one?", "whoever gave up most to stand there", "Four hours of a holiday and four hours of a surgeon's day are not the same price.",
        ["nobody, they were free", "What else could those four hours have been?"], ["they all paid the same", "A student on holiday and a surgeon stood side by side. Did they give up the same?"]),
      pick("Drought ruins the olive harvest. What happens to the price of sunflower oil?", "it goes up", "The frost and the tea, in another kitchen.",
        ["nothing, the sunflowers are fine", "Where do people go when olive oil gets dear?"], ["it goes down", "Are more people reaching for that bottle now, or fewer?"]),
      pick("A storm is coming and candles triple in price. The council forbids it. Whom does the old price suit?", "whoever gets to the shop first", "The candles go to the first in line, and nobody in the next town has a reason to load a van with more.",
        ["everybody in town", "There are as many candles as before. Who buys a whole box at the old price?"], ["the next town, with candles to spare", "Would you drive through a storm to sell them at the old price?"]),
      pick("A free car park is full by eight in the morning. The one beside it charges €5 and has room. What do people pay at the free one?", "time, by coming early or circling", "There's nearly always a price. Here it's paid in mornings.",
        ["nothing, it's free", "What are they doing there at half past seven?"], ["€5 as well", "Not in coins. What do they give up instead?"])
    ], [
      explore("sandbags", "A flood is coming, and sandbags cost €3 a load. The next town would bring more, if it paid for the trip. Find the price at which they go round.",
        "Three loads came at €3, and seven loads at €7. The council had thought of forbidding more than €3. What would that have kept away?", "four loads of sandbags", "At €7, three of the ten people still go without. The town could buy those, and still want the price to call for more.",
        ["only greed", "Greedy or not, what did they bring at €7 that they didn't at €3?"], ["nothing", "How many loads at €3, and how many at €7?"]),
      pick("The same fields can grow wheat or barley. Beer is in fashion, and barley doubles in price. What happens to bread?", "it gets dearer", "What a wheat field costs is the barley it could have grown.",
        ["nothing, bread is made of wheat", "What would you plant next year?"], ["it gets cheaper", "Some wheat fields turn to barley. Is there more flour now?"]),
      pick("Milk is capped below what people would pay. Cheese isn't. Where does more of the milk go?", "into cheese", "Another use for the same milk, with a price that's still allowed to speak.",
        ["to the shops, it's cheap there", "Cheap for you. What does the dairy earn on each use?"], ["the same places as before", "One of them now pays the dairy less. Would you send as much there?"]),
      pick("Water from the village well is free, and it runs dry every summer. Now each bucket costs a little. What will you see less of first?", "gardens watered at noon", "Nobody had to decide what counts as waste. Each household knows its own least useful bucket.",
        ["people drinking", "At a little per bucket, which one would you give up first?"], ["rain", "A price can do a lot. Whose behaviour does it change?"]),
      chain("A disease strikes the pigs. Follow it to the chicken farm.", [["fewer pigs come to market", "What does the disease change first?"], ["pork gets dearer", "Fewer pigs. What do shoppers see?"], ["some people buy chicken instead", "What would you put in the pan?"], ["chicken gets dearer", "More people want the same birds. What then?"], ["chicken farmers raise more birds", "The higher price is news for someone else too."]],
        "The chicken farmer never saw a sick pig.", ["the chickens fall ill too", "Only the pigs did. What travels from one farm to the other?"]),
      pick("Two towns, alike in everything, except that one caps rents well below the usual. Someone wants to build flats to let. Where?", "in the town without the cap", "The town with the longer queue gets fewer new flats. That's why many caps leave out new buildings.",
        ["in the capped town, more people are looking", "They are. What would each flat bring in?"], ["either, it's the same work", "The same bricks and the same work. The same rent?"])
    ], [
      explain("A child asks: why doesn't the government just make everything cheap?", "Something like: it can make the number small, but not the pile big. If bread is cheap by law, more people want it and fewer bake it. Some then go without, only now you can't see it on the label.", "What was missing? If it was the bakers, look at the flats to let in lesson 3. If it was the queue, look at the crowd."),
      pick("Someone says: in our country, hospitals are free. What would you add?", "free for the patient, paid for some other way", "You can be all for it and still ask. Knowing what it costs is how you look after it.",
        ["then they can't be good", "Nobody said so. What does it take to run one?"], ["nothing, that's right", "Who pays the nurses? What else could the building be?"]),
      explain("After a storm, water costs three times as much. Make the case for letting it, then the case for stopping it.", "Something like: let it rise, and people take one bottle and not ten, and someone drives through the night with more. Stop it, and a thin purse still has a chance, if it's early. Could you do both, with a free price and some help for those who can't pay?",
        "Picture two people: one with money who came late, and one with none who came early. What does each rule do for them?"),
      pick("Someone says: there's a shortage of everything, because there's never enough for all we want. Which word do they need?", "scarcity", "Scarcity is there at any price. A shortage goes when the price is free to move.",
        ["incentive", "That's a reason to act. Which one means not enough for every use?"], ["price ceiling", "Is there a law in that sentence?"]),
      explain("Take a frost, a war or a strike from the news. Follow it, step by step, to something in your own kitchen.", "Only you can check this. Every step should be someone seeing a price and doing something. If a step only says and then it got dearer, ask who wanted what, and why.",
        "Start at the other end. Take one thing from the kitchen and ask what it's made of, and where that comes from."),
      pick("One person would cap rents, another wouldn't. What do both have to face?", "there are only so many homes to share out", "By price, by queue or by luck, that part is about who. How to get more homes is another question, and the longer one.",
        ["prices are always fair", "One of them would object. What's true whoever wins?"], ["landlords are greedy", "One of them might say so. What's true whoever wins?"])
    ]],

    // Lessons 1 to 6: six questions each
    6: [[
      pick("The barns hold a surplus of wheat, and some people in the country are hungry. Can both be true?", "yes, a surplus is about the price", "Too much at that price. Nobody said too much for people to eat.",
        ["no, the hungry would eat it", "At the price the law asks, could they buy it?"]),
      pick("Everyone calls the village shop greedy, and it closes. Who loses most?", "those who can't get to the big shop", "For them the dear shop was the cheap one, once you count the journey.",
        ["only the owner", "Who used to buy there, though it cost more? Why?"], ["nobody, the big one is cheaper", "Cheaper for whom? How do you get there without a car?"]),
      pick("A town has nine parks, and everyone loves them. Should it build a tenth?", "depends what the tenth adds, and what else the money could do", "Nobody was asking whether parks are good.",
        ["yes, people love parks", "They love the nine. How much would they notice one more?"], ["no, nine is plenty", "Perhaps. What if the tenth is where nobody has one?"]),
      pick("A state promises to buy all wheat at a high price. What is in its stores ten years on?", "mountains of wheat", "The promise told every farmer, every year, to grow a little more.",
        ["hardly any, the farmers grew rich and stopped", "Each extra tonne earns the same high price. Would you stop?"], ["as much as before", "What does a high price tell a farmer?"]),
      pick("The same seat on the same plane costs €40 in March and €200 before Christmas. What does the €200 tell you?", "more people want the few seats there are", "The plane hasn't changed. The crowd at the gate has.",
        ["the flight costs five times as much to run", "Same plane, same distance. What's different at the airport?"], ["there's no competition in December", "The same airlines fly. What's different about the travellers?"]),
      pick("The bus is packed at eight in the morning and nearly empty at night. When does one more passenger cost the company more?", "at eight in the morning", "At night the seat is there anyway. At eight, one more may mean another bus.",
        ["at night, so few share the fuel", "The bus runs either way. What does filling an empty seat add?"], ["the same, a passenger is a passenger", "Where do you put one more at eight?"])
    ], [
      explore("ferry", "A ferry trip costs €300, plus €2 for each passenger. Go up to 100 passengers.",
        "A trip costs €300, plus €2 a passenger. With 100 passengers, a ticket has to cost €5. A second ferry starts, and each gets 50 passengers. What must a ticket cost now?", "€8, to cover each ferry's costs", "Two ferries cost more than one. What you get for it is somewhere else to go. Which matters more isn't always clear.",
        ["still €5, there are 100 passengers", "How many share each ferry's €300?"], ["less than €5, thanks to competition", "Competition can push a price down. For how long below what it costs to sail?"]),
      drawn(explore("garden", "Six buckets of water a day, for tomatoes and roses to sell. Find where they earn the most.",
        "Four buckets on tomatoes and two on roses is best. Now roses earn twice as much. What do you move?", "one bucket, to the roses", "A third bucket on roses now earns €4, the fourth on tomatoes only €3.",
        ["all of them, to the roses", "Your first bucket on tomatoes earns €8. What would a sixth on the roses earn?"], ["nothing", "Double what a third bucket on the roses earns. Is it more than the fourth on the tomatoes?"])),
      pick("Half a bridge is built for €5 million. Finishing it takes €5 million more. A ferry that does the job just as well, for as long, costs €3 million in all. People must get across. What now?", "buy the ferry", "What's spent is spent. Compare only what comes next: €5 million or €3 million.",
        ["finish it, or €5 million is wasted", "Which of the two brings that money back?"], ["neither", "People must get across. What's the least that takes?"]),
      pick("Three phone companies become one. What do you expect prices to do?", "depends: lower costs, but nowhere else to go", "One pulls prices down and the other pulls them up. That's why mergers are argued about.",
        ["fall for sure, it has only one rent to pay", "Its costs may well fall. What would make it pass that on to you?"], ["rise for sure, there's nowhere else to go", "That pulls them up. What could one network save that three couldn't?"]),
      chain("A law lifts pay for shop helpers far above the usual. Follow it to the self-checkout.", [["an hour of help costs more", "What does the law change for the shop?"], ["the shop tries to use fewer hours", "Help is dearer. What does the shop try?"], ["a self-checkout starts to pay for itself", "It wants fewer hours. What was too dear until now?"], ["fewer beginners are taken on", "The machine is in. Who isn't?"]],
        "If the rise is small, this chain may hardly move. How much matters here too.", ["the shop sells more bread", "Dearer help, same customers. Where would more bread come from?"]),
      pick("All in, a loaf costs the big shop €1 and the corner shop €2. A law caps bread at €1.50. What happens?", "the corner shop stops selling bread", "The cap was meant for those who pay the most. Now they have to travel for a loaf.",
        ["both sell it at €1.50", "The corner shop loses 50 cents a loaf. How long would you do that?"], ["the corner shop's costs fall", "Did the law change its rent, or the number of its customers?"])
    ], [
      explain("Someone says: you can't put a price on health. What do you answer?", "Something like: we do it whenever we choose. Money for one treatment isn't there for another patient, or for safer roads. Better to ask where the next million euros does most good than to pretend we aren't asking.", "What was missing? Go back to the eight million euros in lesson 6, and say what the last million did on roads."),
      pick("A minister says: this project creates 500 jobs. What's a good next question?", "what would those people and that money do otherwise?", "Some of those jobs may be new, and some only moved. The headline counts them all.",
        ["are they good jobs?", "Worth asking. But first: are they extra?"], ["none, jobs are good", "Where does the money come from, and what won't it pay for now?"]),
      explain("A hotel's costs come to €100 a room each night. In November it lets one for €60. Has it gone mad?", "Something like: most of the €100 is there whether anyone sleeps in the room or not. One more guest costs some laundry and a breakfast. As long as €60 is more than that, it beats an empty bed. It couldn't live on €60 all year, though.",
        "Leave the room empty for a night. Which costs go away, and which don't?"),
      pick("Every home must have a fast cable, says a minister, whatever it costs. The last hundred farms would take €50,000 each. What might you ask those farmers?", "would you rather have the €50,000?", "If most would take the money, the cable is worth less to them than it costs. There may be other reasons to lay it, but then those should be named.",
        ["nothing, fair is fair", "The money is for them. Might they know a better use for it?"], ["can't you do without?", "They could. But is it only a cable or nothing?"]),
      explain("Capped flats are hard to find, and guaranteed butter is hard to get rid of. Explain both with one idea.", "Something like: in both, the price has been told to stay where it is. Held too low, it leaves people wanting. Held too high, it leaves things over. A price that can move would close the gap, though not everyone would like where it stops.",
        "In both cases, ask what the price would do next if nobody held it."),
      explain("Take something you believe about prices. What would you have to see to change your mind?", "Only you can check this. If you named something you could really go and look at, you have an idea you can test. If nothing could change your mind, it isn't a finding yet.",
        "Take a smaller belief, say about one shop in your street. What would prove it wrong?")
    ]]
  };

  const finals = [
    // Level 1: eight questions each
    [[
      pick("A town gives its old harbour to a museum, for nothing. What does the museum cost the town?", "the best other use of the harbour", "Homes, perhaps, or what a buyer would have paid. A gift has a cost too.",
        ["nothing, it was a gift", "Did somebody else want the harbour?"], ["what the harbour cost to build", "That was long ago. What could the town do with it now?"]),
      pick("The hottest day of the year. Ice costs what it always does, and by noon it's gone. What could the price have done, and didn't?", "tell people that ice had become scarce", "So the first few bought as if it were an ordinary day.",
        ["keep the ice cheap", "It did do that. Who got any?"], ["make more ice by noon", "Could any price do that so fast? What could it have done?"]),
      pick("Overnight, everyone has twice as much money. What is there more of in the morning?", "money", "And as many loaves as yesterday, so the prices are the next thing to change.",
        ["bread and homes", "Who baked, and who built, during the night?"], ["everything", "Look on the shelves. What came overnight?"]),
      pick("A law keeps sugar dear. Who will fight hardest to keep the law?", "the few who grow sugar", "A few gain a lot each, and many lose a little each. Guess who writes to the minister.",
        ["the many who buy it", "What does it cost you in a year? Would you travel to the capital over it?"], ["nobody, everyone loses", "Who gets the higher price?"]),
      pick("A shop closes for good this week. It paid €40 each for its last lamps, and is offered €15 each. No better offer will come. Should it take it?", "yes, €15 is better than nothing", "The €40 is history. What a lamp costs the shop now is the best it could still get for it.",
        ["no, it would lose €25", "When was the €40 spent? Does keeping the lamp bring it back?"], ["only if it gets €40", "Nobody will offer that. What is a lamp worth to a shop that's shut?"]),
      pick("Two queues every morning: one at a popular bakery, one for flats under a cap. Which is more likely to go away by itself?", "the one at the bakery", "The baker may ask more, or bake more, or someone opens next door. Under the cap the first is forbidden, and the others hardly pay.",
        ["the one for flats", "What would have to change? Is it allowed to?"], ["neither", "The baker sees that queue every day. What might a baker do?"]),
      pick("We need bread more than perfume, and perfume costs more. What does a price measure, then?", "what one more is worth, and takes to make", "There's so much bread that one more loaf changes little. Let it run short, and watch.",
        ["how much we need it", "Then what would air cost?"], ["how silly people are", "Would you pay a perfume price for a tenth loaf today?"]),
      pick("A street has one bakery, shut on Sundays. A second one opens. A month later the first is open on Sundays. Why now?", "its customers have somewhere else to go", "Competition isn't only about the price.",
        ["the baker has become friendlier", "Perhaps. Why this month?"], ["people have begun to like bread on Sundays", "They probably always did. What's new in the street?"])
    ], [
      pick("Old rents are capped, and new ones aren't. A widow lives in five rooms, a family of five in two. Why doesn't she move somewhere smaller?", "her five rooms cost less than a small flat would now", "She does what the price tells her. It's the price that's telling old news.",
        ["she's selfish", "What would she pay for a small flat if she signed for it today?"], ["there aren't enough rooms", "Seven rooms and six people. Is it the number?"]),
      pick("A shop in a street with many thefts charges more. By law it now has to charge what others do. What next?", "it may well close", "The higher price was paying for something. Now nobody is.",
        ["its neighbours save money", "For how long, if the price no longer covers the thefts?"], ["the thefts stop", "What did the law change for a thief?"]),
      pick("A new medicine would save 100 people a year. Another year of tests would show if it also harms some. Do you wait?", "weigh the harm of haste against the harm of waiting", "Safe, compared with what? Nobody counts those who died waiting, unless you do.",
        ["yes, wait until it's quite safe", "And the hundred people who needed it that year?"], ["no, never wait", "What if it harmed 500 people? How would you know?"]),
      explore("rides", "New Year's Eve. A ride home costs €4 on other nights, but tonight many drivers would sooner be at a party. Find the price at which rides go round.",
        "At €4, ten people want a ride and two of them get one. At €8, six people do. What else is true?", "it's dearer for the two who'd have had one at €4", "Four more rides, at a price those two would rather not pay. Most changes in a price have someone on each side.",
        ["everyone gets home at €8", "Ten people wanted a ride at €4. How many people got one at €8?"], ["only the drivers gain", "Four more people got a ride. Did they have to take it?"]),
      pick("A game took years to write, and copying it costs nothing. Suppose ten companies may all copy and sell it. Where does the price go?", "close to nothing", "Lovely for players tonight. But who will write the next one? That's one reason copying is usually forbidden for a while.",
        ["high, those years have to be paid for", "Which of the ten companies has to pay for them?"], ["wherever the writer sets it", "Nine other companies sell the same game. What if the writer asks €30?"]),
      pick("A tax makes fuel dearer. Who cuts back first?", "those with an easy other way", "One lives beside a station, another at the end of a track. Same price, different choices.",
        ["everyone, by the same amount", "One lives beside a station, another at the end of a track. Do they have the same choices?"], ["whoever drives the most", "Suppose that's a country doctor. What else could they do?"]),
      chain("War stops the oil ships. Follow the oil to a holiday island.", [["less oil reaches the ports", "Where does it begin?"], ["fuel costs more", "Less oil. What do airlines see?"], ["flights cost more", "Dear fuel. Who passes the news on?"], ["fewer people fly on holiday", "What do families do about the tickets?"], ["a beach hotel lowers its prices", "Empty rooms. What would you do at the front desk?"]],
        "One piece of news, dear at one end and cheap at the other.", ["the beach is ruined", "The sand is where it was. What does the hotel notice?"]),
      chain("A law keeps sugar dear at home, but not abroad. Follow it back to the growers it was meant to help.", [["sweets cost more to make at home", "Dear sugar. Which other makers notice first?"], ["sweets from abroad are cheaper", "Theirs cost more to make. What do shoppers find on the shelf?"], ["a sweet factory moves abroad", "Shoppers buy the others. What does a factory consider?"], ["the growers lose a customer", "The factory has gone. Who used to sell it sugar?"]],
        "It may still pay for the growers. But less than it seemed to on the day of the vote.", ["people eat more sweets", "At a higher price?"])
    ], [
      explain("Think of any price you paid today. What was it telling you, and who else was listening?", "Nobody can check this but you. A good answer has something scarce in it, someone who used less because of the price, and someone who made more.", "Which of the three was missing: what's scarce, who used less, or who made more? Try it with another price."),
      pick("A politician says: since the cap, rents have stayed low, so it works. Who isn't in that sentence?", "whoever is still looking for a flat", "Low rents are easy to count. People who never found a flat aren't on any lease.",
        ["the tenants", "They're the ones with the low rents. Who has no rent to count?"], ["nobody, it covers everyone", "Whose rent would you look up, for someone without a flat?"]),
      explain("Someone is sure that prices are only about greed. Answer without defending anyone's character.", "Something like: say people are greedy, every day of the year. Prices still go up and down, so something else must be moving. Look at how much there is, how many want it, and where else they can go.",
        "Suppose they're right about people. Then how do you explain a price that falls?"),
      explain("A crowded beach, a village well, a busy road. Take one, and find three ways to share it out. Who does each one suit?", "Something like: a queue suits those with time, a price those with money, a draw the lucky, and rules whoever writes them. Choosing no way at all is a way too: first come, first served.",
        "Think of the ten people and three flats. How many ways of choosing did you find then?"),
      pick("Two economists agree on every number about a cap on rents. One is for it, one against. How can that be?", "they weigh those it helps and those it hurts differently", "The numbers say who gains and who loses. How much each should count, they don't say.",
        ["one of them has made a mistake", "In which number? They agree on all of them."], ["it's all opinion anyway", "Then how did they come to agree on the numbers?"]),
      explain("Explain why nobody lives by safety first, not even the people who say it. Use something you did today.", "Something like: I crossed a road, or drove, or used the stairs. Each had a small risk, and I took it for something I wanted. I'm careful up to a point, and the point is where a bit more care costs more than it seems worth.",
        "What's the riskiest thing you did today? Why did you do it anyway?"),
      explain("Our experiments were simpler than life. What did they leave out? Name one thing.", "Some candidates: people who don't know the price elsewhere, sellers who cheat, one buyer with a hundred times the money of the next, or smoke that drifts over somebody who neither bought nor sold. Any of them can change the answer.",
        "Take the coffee market. Ten people, one price, five cups. What would a real street add?"),
      pick("What's the best sign that you've understood an idea?", "I spot it where nobody pointed it out", "So the real test is outside, and it's on every day.",
        ["I know what it's called", "You can know a bird's name in ten languages. What would you know about the bird?"], ["I got through the quiz", "This one told you where to look. Who will do that tomorrow?"])
    ]]
  ];
  return { upTo, finals };
})();
if (typeof module !== "undefined") module.exports = TestQuizzes;
