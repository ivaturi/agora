// The quizzes of level 1, as data. Every question is a situation no lesson has shown, so there is nothing to recall.
// Kinds are those of lessons.js: pick and chain, plus explain, where you judge yourself: `text` to compare with, `again` if it wasn't quite that.
// `after` is the lesson that has to be finished first. Quiz numbers are saved with your progress: never renumber.
const Quizzes = (() => {
  const pick = (ask, right, text, ...others) => ({ kind: "pick", ask, right, text, others });
  const chain = (ask, links, text, ...others) => ({ kind: "chain", ask, links, text, others });
  const explain = (ask, text, again) => ({ kind: "explain", ask, text, again });

  const list = [
    { about: "costs, news and ceilings", covers: "lessons 1 to 3", after: 3, questions: [
      pick("You inherit a shop and open a bakery in it. What does using the shop cost you?", "the rent somebody else would pay me for it", "You're your own tenant. The rent you turn down is what you pay.",
        ["nothing, it's mine", "Someone offers to rent it tomorrow. What are you turning down?"], ["what my aunt once paid for it", "That money is long gone. What could the shop bring in today?"]),
      pick("You've paid 20 for a film, and after half an hour it's dreadful. What does it cost to stay?", "the rest of the evening", "The 20 is gone either way. Only the evening is still yours to spend.",
        ["the 20", "Do you get it back by leaving, or by staying?"], ["nothing, it's paid for", "What else could you do with the next hour?"]),
      pick("Free tickets, after four hours in a queue. Who paid the most for one?", "whoever gave up most to stand there", "Four hours of a holiday and four hours of a surgeon's day are not the same price.",
        ["nobody, they were free", "What else could those four hours have been?"], ["they all paid the same", "A student on holiday and a surgeon stood side by side. Did they give up the same?"]),
      pick("A president promises to end scarcity. What would have to come true?", "people would have to stop wanting more", "No factory can promise that.",
        ["more factories", "More things, certainly. Would anyone stop wanting?"], ["more money for everyone", "Print twice the money. Are there more homes?"]),
      pick("Drought ruins the olive harvest. What happens to the price of sunflower oil?", "it goes up", "The frost and the tea, in another kitchen.",
        ["nothing, the sunflowers are fine", "Where do people go when olive oil gets dear?"], ["it goes down", "Are more people reaching for that bottle now, or fewer?"]),
      pick("A storm is coming and candles triple in price. The council forbids it. Whom does the old price suit?", "whoever gets to the shop first", "The candles go to the first in line, and nobody in the next town has a reason to load a van with more.",
        ["everybody in town", "There are as many candles as before. Who buys a whole box at the old price?"], ["the next town, with candles to spare", "Would you drive through a storm to sell them at the old price?"]),
      pick("Taxi fares are capped at twice the usual fare. What happens?", "nothing", "A ceiling above the price people agree on is a notice on a wall.",
        ["there's a shortage of taxis", "Is anyone kept from paying, or asking, the usual fare?"], ["fares double", "A cap says how high a price may go. Does it say how high it must?"]),
      pick("Which of these is a shortage, and not only scarcity?", "500 people after 50 seats at 10 each", "At 10 the price isn't doing its work, so a queue does.",
        ["there is only one Mona Lisa", "Only one, true. Is there a price that isn't allowed to rise?"], ["land in Tokyo is very dear", "Dear, yes. Can someone who pays that price find any?"]),
      chain("A disease strikes the pigs. Follow it to the chicken farm.", [["fewer pigs come to market", "What does the disease change first?"], ["pork gets dearer", "Fewer pigs. What do shoppers see?"], ["some people buy chicken instead", "What would you put in the pan?"], ["chicken gets dearer", "More people want the same birds. What then?"], ["chicken farmers raise more birds", "The higher price is news for someone else too."]],
        "The chicken farmer never saw a sick pig.", ["the chickens fall ill too", "Only the pigs did. What travels from one farm to the other?"]),
      explain("A child asks: why doesn't the government just make everything cheap?", "Something like: it can make the number small, but not the pile big. If bread is cheap by law, more people want it and fewer bake it. Some then go without, only now you can't see it on the label.", "What was missing? If it was the bakers, look at the flats to let in lesson 3. If it was the queue, look at the crowd.")
    ] },

    { about: "floors, shops and the next bit", covers: "lessons 4 to 6", after: 6, questions: [
      pick("A state promises to buy all wheat at a high price. What is in its stores ten years on?", "mountains of wheat", "The promise told every farmer, every year, to grow a little more.",
        ["hardly any, the farmers grew rich and stopped", "Each extra tonne earns the same high price. Would you stop?"], ["as much as before", "What does a high price tell a farmer?"]),
      pick("The barns hold a surplus of wheat, and some people in the country are hungry. Can both be true?", "yes, a surplus is about the price", "Too much at that price. Nobody said too much for people to eat.",
        ["no, the hungry would eat it", "At the price the law asks, could they buy it?"]),
      pick("By law no flight costs less than 50, where airlines would ask 30. How will they fight for travellers?", "with better meals and more legroom", "The price can't fall, so the quality rises. The opposite of the peeling paint.",
        ["they won't, all fares are equal", "A seat earns 50 and cost 30. How would you get people to choose yours?"], ["with lower fares", "That's the one thing they may not do. What's left?"]),
      pick("A printer pays 1,000 to set up and 1 for each copy. What must a book sell for to cover that, if 100 are printed? And 1,000?", "11, and then 2", "The setting up costs the same. The second time, ten times as many books share it.",
        ["1, both times", "That pays for the paper. Who pays for setting up?"], ["11, both times", "How many books share the 1,000 the second time?"]),
      pick("Everyone calls the village shop greedy, and it closes. Who loses most?", "those who can't get to the big shop", "For them the dear shop was the cheap one, once you count the journey.",
        ["only the owner", "Who used to buy there, though it cost more? Why?"], ["nobody, the big one is cheaper", "Cheaper for whom? How do you get there without a car?"]),
      pick("Three phone companies become one. What do you expect prices to do?", "depends: lower costs, but nowhere else to go", "One pulls prices down and the other pulls them up. That's why mergers are argued about.",
        ["fall for sure, it has only one rent to pay", "Its costs may well fall. What would make it pass that on to you?"], ["rise for sure, there's nowhere else to go", "That pulls them up. What could one network save that three couldn't?"]),
      pick("A town has nine parks, and everyone loves them. Should it build a tenth?", "depends what the tenth adds, and what else the money could do", "Nobody was asking whether parks are good.",
        ["yes, people love parks", "They love the nine. How much would they notice one more?"], ["no, nine is plenty", "Perhaps. What if the tenth is where nobody has one?"]),
      pick("Half a bridge is built for 5 million. Finishing it takes 5 more. A ferry that does the job just as well, for as long, costs 3 in all. People must get across. What now?", "buy the ferry", "What's spent is spent. Compare only what comes next: 5 or 3.",
        ["finish it, or 5 million is wasted", "Which of the two brings that money back?"], ["neither", "People must get across. What's the least that takes?"]),
      chain("A law lifts pay for shop helpers far above the usual. Follow it to the self-checkout.", [["an hour of help costs more", "What does the law change for the shop?"], ["the shop tries to use fewer hours", "Help is dearer. What does the shop try?"], ["a self-checkout starts to pay for itself", "It wants fewer hours. What was too dear until now?"], ["fewer beginners are taken on", "The machine is in. Who isn't?"]],
        "If the rise is small, this chain may hardly move. How much matters here too.", ["the shop sells more bread", "Dearer help, same customers. Where would more bread come from?"]),
      explain("Someone says: you can't put a price on health. What do you answer?", "Something like: we do it whenever we choose. Money for one treatment isn't there for another patient, or for safer roads. Better to ask where the next million does most good than to pretend we aren't asking.", "What was missing? Go back to the eight million in lesson 6, and say what the last one did on roads.")
    ] },

    { about: "final exam", final: true, covers: "everything", after: 7, questions: [
      pick("A town gives its old harbour to a museum, for nothing. What does the museum cost the town?", "the best other use of the harbour", "Homes, perhaps, or what a buyer would have paid. A gift has a cost too.",
        ["nothing, it was a gift", "Did somebody else want the harbour?"], ["what the harbour cost to build", "That was long ago. What could the town do with it now?"]),
      pick("Overnight, everyone has twice as much money. What is there more of in the morning?", "money", "And as many loaves as yesterday, so the prices are the next thing to change.",
        ["bread and homes", "Who baked, and who built, during the night?"], ["everything", "Look on the shelves. What came overnight?"]),
      pick("Copper gets dear. What will you see first?", "plumbers laying plastic pipes", "The mines come later. Everyone hears the same news, and some can act on it sooner.",
        ["new copper mines", "They may come. How long does it take to dig one?"], ["nothing, people need pipes", "Do they need copper ones?"]),
      pick("The hottest day of the year. Ice costs what it always does, and by noon it's gone. What could the price have done, and didn't?", "tell people that ice had become scarce", "So the first few bought as if it were an ordinary day.",
        ["keep the ice cheap", "It did do that. Who got any?"], ["make more ice by noon", "Could any price do that so fast? What could it have done?"]),
      pick("Old rents are capped, and new ones aren't. A widow lives in five rooms, a family of five in two. Why doesn't she move somewhere smaller?", "her five rooms cost less than a small flat would now", "She does what the price tells her. It's the price that's telling old news.",
        ["she's selfish", "What would she pay for a small flat if she signed for it today?"], ["there aren't enough rooms", "Seven rooms and six people. Is it the number?"]),
      pick("A law keeps sugar dear. Who will fight hardest to keep the law?", "the few who grow sugar", "A few gain a lot each, and many lose a little each. Guess who writes to the minister.",
        ["the many who buy it", "What does it cost you in a year? Would you travel to the capital over it?"], ["nobody, everyone loses", "Who gets the higher price?"]),
      pick("A shop in a street with many thefts charges more. By law it now has to charge what others do. What next?", "it may well close", "The higher price was paying for something. Now nobody is.",
        ["its neighbours save money", "For how long, if the price no longer covers the thefts?"], ["the thefts stop", "What did the law change for a thief?"]),
      pick("A new medicine would save 100 people a year. Another year of tests would show if it also harms some. Do you wait?", "weigh the harm of haste against the harm of waiting", "Safe, compared with what? Nobody counts those who died waiting, unless you do.",
        ["yes, wait until it's quite safe", "And the hundred who needed it that year?"], ["no, never wait", "What if it harmed 500? How would you know?"]),
      chain("War stops the oil ships. Follow the oil to a holiday island.", [["less oil reaches the ports", "Where does it begin?"], ["fuel costs more", "Less oil. What do airlines see?"], ["flights cost more", "Dear fuel. Who passes the news on?"], ["fewer people fly on holiday", "What do families do about the tickets?"], ["a beach hotel lowers its prices", "Empty rooms. What would you do at the front desk?"]],
        "One piece of news, dear at one end and cheap at the other.", ["the beach is ruined", "The sand is where it was. What does the hotel notice?"]),
      explain("Think of any price you paid today. What was it telling you, and who else was listening?", "Nobody can check this but you. A good answer has something scarce in it, someone who used less because of the price, and someone who made more.", "Which of the three was missing: what's scarce, who used less, or who made more? Try it with another price.")
    ] }
  ];

  // Eight of ten on the first try.
  const needed = n => Math.ceil(list[n - 1].questions.length * .8);
  const name = n => list[n - 1].final ? "final exam" : `quiz ${n}`;
  return { list, needed, name };
})();
if (typeof module !== "undefined") module.exports = Quizzes;
