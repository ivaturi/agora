// Three quizzes for each lesson, four questions each: look (notice something), try (change it and predict),
// explain (use it on something new, in your own words). They only use words named up to that lesson.
const LessonQuizzes = (() => {
  const { pick, chain, explore, drawn, explain } = Questions;

  return [
    // 1 · scarcity, cost
    [[
      pick("A free museum, full on a Sunday. What was used up to make that possible?", "the guards' Sunday", "It could have gone to something else. Free is only about the ticket.",
        ["the paintings", "They'll hang there tomorrow as well. What won't come back?"], ["nothing, entry is free", "Who opened the doors this morning?"]),
      pick("In a meadow, everyone breathes as much air as they like and nobody misses any. Is the air scarce there?", "no, nobody has to choose", "Needed and scarce aren't the same. Under water, with one tank, it's another story.",
        ["yes, everyone needs it", "Needed, yes. Does your breath leave somebody else with less?"]),
      pick("Which of these is scarce, in the sense of the lesson?", "an hour on a Saturday", "There's more you'd like to do with it than fits. Being rare isn't the point.",
        ["a rare weed nobody wants", "Rare, yes. Does anyone go without because somebody else has it?"], ["sand in the middle of a desert", "Is anyone there choosing who gets it?"]),
      pick("One free evening, room for one thing. You'd most like the cinema, then dinner with friends, then a concert. You go to the cinema. What did the evening cost?", "dinner with friends", "Only the next best counts. It's the one you'd really have had.",
        ["dinner and the concert", "Without the cinema, could you have done both?"], ["nothing but the ticket", "What would you have done if the cinema had been closed?"])
    ], [
      explore("soils", "Four fields, some better for wheat than others. Get 20 shirts, and keep as much bread as you can.",
        "The fields give 9, 3, 12 and 6 loaves, or 10 shirts each. Which two do you give to cotton?", "the two that give least bread", "The same 20 shirts, for 9 loaves instead of 21 loaves.",
        ["the two that give most shirts", "Look again: how many shirts does each field give?"], ["any two, it's the same", "Try the two best wheat fields. How much bread is left?"]),
      pick("Four fields give 12, 9, 6 or 3 loaves, or ten shirts each. The two poorest already grow cotton. What do ten more shirts cost?", "9 loaves", "The first ten shirts cost 3 loaves, the next ten 6 loaves, and now it's 9 loaves. The more you want of something, the more you often have to give up for it.",
        ["3 loaves, like the first ten", "That field is taken. Which one is next?"], ["12 loaves", "You could pay that. Is there a field that costs you less?"]),
      pick("A field gives bread for 10 people or shirts for 10 people. With a new kind of cotton it gives shirts for 20 people. What happens to the cost of a shirt, counted in bread?", "it halves", "Giving up bread for 10 people now brings 20 shirts instead of 10 shirts. And nobody touched a price tag.",
        ["it stays the same", "The field still costs bread for 10 people. How many shirts do you get for that now?"], ["it doubles", "More shirts come from the same field. Does each one cost more bread, or less?"]),
      pick("You win a concert ticket. A stranger offers €60 for it, and you go to the concert instead. What did going cost you?", "at least the €60 I turned down", "Getting something free doesn't make it free to use.",
        ["nothing, the ticket was free", "What would be in your pocket if you'd said yes?"], ["the price printed on the ticket", "Did you pay that? What did you turn down?"])
    ], [
      explain("Grandmother looks after the children, free of charge. What does it cost, and who pays?", "Something like: her days. She could spend them in the garden, with friends or at work, and the best of those is the cost. She may well think it's worth it. It still isn't nothing.",
        "What would she do on a day without the children? Start there."),
      pick("A friend explains: cost is the money you pay. Where does that break down?", "where something is given up and no money moves", "The village paid for its shirts in bread. Money is one way of counting, and not the only one.",
        ["with things that are very cheap", "Those still have a price tag. What about things that have none?"], ["it never does", "What did the village pay for its shirts?"]),
      pick("A president promises to end scarcity. What would have to come true?", "people would have to stop wanting more", "No factory can promise that.",
        ["more factories", "More things, certainly. Would anyone stop wanting?"], ["more money for everyone", "Print twice the money. Are there more homes?"]),
      explain("Explain why a very rich person still has to choose. Leave out the word scarcity.", "Something like: their day has 24 hours too. An evening spent one way can't be spent another, whatever is in the bank. And only one of them can live in the best house on the hill.",
        "Put money aside. What does a rich person have no more of than you?")
    ]],

    // 2 · price, incentive
    [[
      pick("A street seller asks €5 for an umbrella on a dry day and €10 in the rain. What does the €10 tell you?", "more people want one right now", "Same umbrella, same seller. What changed is the crowd.",
        ["umbrellas cost more to make in the rain", "Were these made this morning?"], ["the seller has turned greedy", "Was the seller less fond of money yesterday?"]),
      pick("Tomatoes cost €2 a kilo in August and €5 in January. What do you see in that?", "in winter they're harder to come by", "A price can have winter in it.",
        ["people love them more in January", "Do people buy more of them in January, or fewer?"], ["a rule about the seasons", "Who would have written it? What does a tomato need to grow?"]),
      pick("The same hotel room by the sea costs €200 a night in August and €60 in November. What does the €60 say?", "come now, there's room", "And the €200 says: come another time, unless August matters a lot to you.",
        ["the room has got worse", "Same bed, same view. What's different outside?"], ["the owner is generous in November", "Then why not in August?"]),
      pick("Coffee went from €4 to €6 a cup in every shop. What can't the price tell you?", "why it happened", "Frost, war or a new fashion for coffee: it looks the same on the shelf. You can act on it all the same.",
        ["that it's a good time to use less", "What did the ten people in the lesson do when they saw a higher price?"], ["that it's a good time to sell beans", "What did the farmer in Vietnam read in it?"])
    ], [
      explore("tickets", "Ten people, four tickets. Find the price at which they go round.",
        "At €3, nine people wanted one of the four tickets. At €8, four people did. What did the price change?", "how many people wanted one", "There were four tickets all along.",
        ["how many tickets there were", "How many were there at €3, and at €8?"], ["who deserves one most", "Does a price know anything about that?"]),
      explore("apples", "This time growers can bring more, if it's worth their while. Try at least four prices.",
        "At €3, eight people want a basket of apples, and two baskets are for sale. At €8, three people want one, and seven baskets are for sale. What does a rising price do?", "fewer are wanted, more are for sale", "One number, and it pushes the two sides in opposite directions.",
        ["more are wanted, more are for sale", "Eight people wanted some at €3. And at €8?"], ["fewer are wanted, fewer are for sale", "Two baskets were for sale at €3. And at €8?"]),
      pick("Turn the frost around: a record coffee harvest. What would you expect of tea?", "it gets a little cheaper", "Cheap coffee draws some people away from tea. The same path, the other way.",
        ["it gets dearer, as after the frost", "After the frost people came over to tea. Which way do they go now?"], ["nothing, it's another plant", "So it was with the frost. Who drinks both?"]),
      pick("Butter gets much dearer. Oil does nearly as well in some of a baker's recipes. What do you expect to find?", "oil in some, butter where it matters most", "Nobody forbade butter. The price made the baker ask where it's worth it.",
        ["the same recipes, only dearer", "Would you change nothing, if oil did nearly as well?"], ["no butter anywhere", "Is there a recipe you wouldn't touch? So where would you save first?"])
    ], [
      explain("A town wants less rubbish, so it charges for every bag. What will people do? Include something the town didn't want.", "Something like: some buy less packaging and sort more. Others squeeze more into one bag, or leave it by the road. The charge gives a reason to act. It doesn't choose how.",
        "Imagine paying for each bag yourself. List every way to put out fewer, the bad ones too."),
      pick("A friend says: prices go up because sellers want more money. What doesn't fit?", "sellers always want more, and prices also fall", "Something that never changes can't explain something that does.",
        ["sellers don't care about money", "Do you know one who'd turn it down?"], ["nothing, that's the reason", "Then why does a hotel by the sea ask less in November?"]),
      explain("A big city has breakfast every morning, and nobody is in charge of breakfast. How does that work?", "Something like: bakers, drivers and farmers each watch a few prices and do what pays. If bread runs short somewhere, its price rises there, and someone brings more. Nobody needs the whole picture.",
        "Start with one baker. What does that baker need to know, and what not?"),
      pick("An office pays programmers for every fault they fix. In a month, they've fixed three times as many. What would you check?", "whether they now make more faults", "An incentive works on what you pay for, not on what you meant.",
        ["nothing, it worked", "You pay for each one fixed. What's the easiest way to have more to fix?"], ["whether the faults were hard to fix", "Fair. But what else might someone do, paid by the fault?"])
    ]],

    // 3 · price ceiling, shortage
    [[
      pick("After a flood, one shop sells water at €1 a bottle and has none left. Another asks €3 and has plenty. Where is there a shortage?", "in the first shop", "Dear and on the shelf is one problem. Cheap and gone is another.",
        ["in the second, it's dearer", "Dear, yes. Can you walk out with a bottle?"], ["in both, there was a flood", "Can someone who pays €3 find one?"]),
      pick("An old photograph: a long queue for bread at a low legal price. What are people paying that isn't on the label?", "hours of standing", "And the baker can't bake with those.",
        ["nothing, the bread is cheap", "What are they all doing with their morning?"], ["extra money to the baker", "The law says how much the baker may take. What else are they giving up?"]),
      pick("Taxi fares are capped at twice the usual fare. On an ordinary day, what happens?", "nothing", "A ceiling above the price people agree on is a notice on a wall.",
        ["there's a shortage of taxis", "Is anyone kept from paying, or asking, the usual fare?"], ["fares double", "A cap says how high a price may go. Does it say how high it must?"]),
      pick("Which of these is a shortage, and not only scarcity?", "500 people after 50 seats at €10 each", "At €10 the price isn't doing its work, so a queue does.",
        ["there is only one Mona Lisa", "Only one, true. Is there a price that isn't allowed to rise?"], ["land in Tokyo is very dear", "Dear, yes. Can someone who pays that price find any?"])
    ], [
      explore("bikes", "Bikes for hire cost €6 a day, and five people ride. For less, some owners would sooner keep theirs at home. Now a law says at most €4 a day. Bring the price down to €4.",
        "At €6, five people rode. At €4, seven people want a bike, and three bikes are for hire. How many people ride now?", "three people", "Seven people would like to, and three can. Cheaper for those three, and two fewer rides than before.",
        ["seven people", "Seven people want one. How many bikes are there?"], ["five people, as before", "Can five people ride three bikes?"]),
      pick("Bikes go round at €6 a day, but a law holds them at €4. Now the limit is moved up to €9. Where does the price go?", "back to about €6", "Above €6 there would be bikes nobody hires, and an owner would sooner ask a little less.",
        ["up to €9", "At €9, some bikes stand idle. What does their owner do?"], ["it stays at €4", "People are queuing at €4, and an owner may now ask more. Then what?"]),
      pick("Rents are capped. The law says nothing about what a landlord may charge for the furniture. What do you expect?", "flats with very dear sofas", "Hold a price down in one place, and it looks for another way up.",
        ["landlords giving furniture away", "With forty people at the door, do they need to?"], ["nothing, a cap is a cap", "The rent can't rise. What still can?"]),
      chain("A storm stops half the petrol lorries, and petrol is capped at the usual price. Follow it to the queue at dawn.", [["the price stays as it was", "What does the cap do first?"], ["drivers fill up as on any other day", "The price hasn't changed. What do drivers do?"], ["the pumps are dry by noon", "Everyone fills up, from half as much petrol. What then?"], ["next day, people queue before dawn", "They've seen dry pumps. What would you do tomorrow?"]],
        "The storm made petrol scarce. The queue came from a price that didn't say so.", ["drivers leave some for the ambulances", "Some would. What tells the others that petrol is short?"])
    ], [
      explain("Rents are capped. One neighbour says: it saved my home. The other says: my son can't find one. How can both be right?", "Something like: the cap lets those who have a flat stay in it. It also means fewer flats to let, and more people after each. The help is real and so is the gap. They land on different people.",
        "Take them one at a time. Who already has a flat, and who is looking?"),
      pick("A friend explains: a shortage is when there's very little of something. What's missing?", "the price", "There can be plenty of something and still a shortage, if the price is held low enough.",
        ["how little, exactly", "There's one Mona Lisa. Is there a shortage of them?"], ["nothing", "In the second town nobody lost a home, and still nobody could find a flat. What had changed?"]),
      pick("A band sells its tickets at €50. They're gone in a minute, and outside the hall they change hands at €200. What put the price at €200?", "how much fans want the few there are", "The band asked less than fans would pay. The €200 shows by how much.",
        ["the people reselling them", "They'd love to ask €2,000. Why don't they?"], ["the band", "The band asked €50. What happened after that?"]),
      explain("You're the mayor. Rents are too high for many people. Name something other than a cap, and say what it would cost.", "Something like: let more homes be built, which takes years, and somebody's view. Or help people with the rent, which takes money from something else, and if no homes are added, part of it may turn into higher rents. None of them is free. Which would you rather pay?",
        "Try each idea on two questions. Does it add a home? What is given up for it?")
    ]],

    // 4 · surplus, price floor
    [[
      pick("Closing time at the market. One stall shouts: half price! The other packs up full crates, and may not go lower. Which has a price floor?", "the one packing up", "At the other stall, the surplus is disappearing as you watch.",
        ["the one shouting", "What did its price just do?"]),
      pick("Which of these is a surplus?", "grain nobody buys at the price the law sets", "Not simply a lot. More than anyone will buy at that price.",
        ["a huge harvest, sold out by evening", "A lot, certainly. Is any left over?"], ["more shoes in a wardrobe than anyone wears", "A lot of shoes. Is somebody trying to sell them?"]),
      pick("A law says bread may not cost less than €1 a loaf. Every baker charges €2 already. What do you notice?", "nothing", "A floor below the agreed price is a notice on a wall, like a ceiling above it.",
        ["bread left over", "If some is left, may a baker still go down to €1.50?"], ["bread at €1", "The law says how low it may go. Does anyone have to?"]),
      pick("A row of empty taxis, a street full of people walking, and a notice: €20 or more, by law. What are the drivers waiting for?", "someone who'll pay €20", "At €12 some would ride and some would drive. Neither is allowed to say so.",
        ["for more people to come by", "The street is full. What does the notice ask of them?"], ["nothing, they're resting", "Would they turn down €12, if they could take it?"])
    ], [
      explore("eggs", "Eggs cost €4 a box. If they sold for more, farmers would bring more of them. Now a law says at least €7 a box. Raise the price to €7.",
        "At €4, six boxes were sold. At €7, three boxes. What did the farmers take in together, before and after?", "€24, then €21", "Dearer eggs and less money. With other numbers it could go the other way: it depends on how many buyers walk off.",
        ["€24, then €63", "That's nine boxes at €7. How many boxes were sold?"], ["the same both times", "Boxes sold, times the price. What do you get at €4, and at €7?"]),
      explore("eggsFree", "The law is gone, and the price is still €7 a box. Bring it down until nothing is left over.",
        "In a real market, who would have picked that price?", "nobody in particular", "Boxes left over push it down, people going without push it up. It settles where neither pushes.",
        ["the farmers", "Could one of them hold out for €7, with boxes left over next door?"], ["the buyers", "They'd like it lower still. What would happen then?"]),
      pick("By law no flight costs less than €50, where airlines would ask €30. How will they fight for travellers?", "with better meals and more legroom", "The price can't fall, so the quality rises. The opposite of the peeling paint.",
        ["they won't, all fares are equal", "A seat could be sold at €30, and brings in €50. How would you get people to choose yours?"], ["with lower fares", "That's the one thing they may not do. What's left?"]),
      pick("To shrink a surplus of wheat, a state pays farmers to leave a fifth of their land empty. Which fifth will they leave?", "the poorest soil", "So the harvest shrinks by less than a fifth. The state paid for land, when it wanted less wheat.",
        ["the best soil", "The payment is the same for either. Which would you miss less?"], ["any fifth, it's all land", "Some of it gives twice the wheat. The payment is the same. So?"])
    ], [
      explain("The law keeps milk dear. A dairy farmer asks: so why am I not rich?", "Something like: each can brings in more, but fewer are bought. If nobody pays for the rest, you worked for nothing. If the state pays, that's everyone's taxes, yours too. And the same law tells every other farmer to keep more cows.",
        "Follow the cans. How many are filled, how many are sold, and who pays for the others?"),
      pick("A ceiling and a floor push in opposite directions. When they bite, what do they usually have in common?", "fewer buyers and sellers make a deal", "One leaves buyers without a seller, the other sellers without a buyer. Either way, some deals both would have liked don't happen.",
        ["both leave things over", "One of them leaves people wanting. Which?"], ["both help everyone who's poor", "A poor family finds no flat, or can't pay for the milk. Were they helped?"]),
      explain("Should the minimum wage go up? Make the best case for it, then the best case against.", "Something like, for: those who keep their job earn more, and where there are few employers to choose from, pay can sit below what the work is worth. Against: set high enough, it keeps some beginners from being hired at all. How high, and where, decides a lot.",
        "Which side was harder? Picture one person that side is about, and tell their story."),
      pick("There's a butter surplus. A friend says: so everybody has all the butter they'd like. What do you say?", "all they'd like at that price", "Halve the price and see how fast it goes.",
        ["yes, or they'd have bought it", "At half the price, would nobody take a little more?"], ["no, there isn't enough butter", "The stores are full of it. What keeps it there?"])
    ]],

    // 5 · fixed cost, competition
    [[
      pick("A baker sells one more loaf today. Which cost doesn't move?", "the rent", "A fixed cost. The loaf brings its own flour and bag, and shares the rent.",
        ["the flour", "Does one more loaf need any?"], ["the paper bags", "What does the loaf go home in?"]),
      pick("Ten stalls sell the same oranges side by side at €3 a kilo. One of them starts asking €4. What do you see within the hour?", "its customers at the other nine stalls", "Nobody told it off. They took two steps to the left.",
        ["the others going up to €4", "And if one of them stays at €3, who gets the customers?"], ["nothing, it's only €1 more", "With the same oranges two steps away?"]),
      pick("Soup costs €8 a bowl in the valley and €12 in a hut on the mountain, where everything arrives by cable car. What are you paying for?", "soup on a mountain", "The same thing in another place is another thing. That there's only one hut may add a little too.",
        ["better soup", "Suppose it's the same recipe. What did it take to get it up here?"], ["only the owner's greed", "The valley has greedy people too. What's different up here?"]),
      pick("An airport has one café, and coffee is dear. A second café opens. What would you watch?", "the first café's price", "Travellers can now walk away from it. If its price was high for lack of competition, that's where you'd see it.",
        ["whether the owner is friendlier", "Pleasant. But what can you do now that you couldn't yesterday?"], ["whether more people fly", "For the coffee? What can those already there do now?"])
    ], [
      explore("press", "Setting up a printing press costs €1,000, and each copy costs €1 more. Go up to 1,000 copies.",
        "Setting up costs €1,000, and each copy €1 more. From 100 to 200 copies, a copy gets €5 cheaper. And from 500 to 1,000 copies?", "only €1 cheaper", "Most of the sharing is done early. Being bigger helps, and then it helps less.",
        ["€5 cheaper again", "At 500 copies, a copy costs €3. Could it still fall by €5?"], ["no cheaper at all", "What is each copy's share at 500 copies, and at 1,000 copies?"]),
      pick("A train costs €1,000 to run, full or empty. It's about to leave with 150 seats free, and a student offers €4 for one. Does the railway lose by saying yes?", "no, the seat would go empty", "The cost was there already. But if everyone paid €4, who would pay for the train?",
        ["yes, €4 doesn't cover a seat's share", "Does the train cost more to run because the student is on it?"], ["yes, a seat is used up", "What would have happened to that seat otherwise?"]),
      pick("Two shops side by side sell the same things. One has its rent doubled. Can it simply add that to its prices?", "hardly, people would go next door", "Its costs are its own problem, as long as there's a shop next door. If every rent had doubled, it would be another story.",
        ["yes, costs go into the price", "You're standing between the two. Where do you go in?"], ["yes, if it explains why", "Would you pay extra for the explanation? Every week?"]),
      chain("A new road makes it easy to drive to the city. Follow it to the shelf of the village grocer.", [["people shop in the city", "What does the road let them do?"], ["the grocer has fewer customers", "They've gone to the city. What does the grocer notice?"], ["each sale carries more of the rent", "Fewer sales, same rent. Who shares it?"], ["the grocer has to charge more, or close", "Each sale carries more. What can the grocer do?"]],
        "Good for those with a car. The road didn't ask the others.", ["the grocer's rent goes up", "Nobody raised it. What changed is how many share it."])
    ], [
      explain("A cup of tea in a café costs far more than a tea bag. Explain that to someone who feels cheated.", "Something like: you're also paying for the table, the rent, the heating and somebody's afternoon, and most of that costs the same when the room is half empty. If the café asked far more than all that, someone could do well by opening next door.",
        "Take away the tea. What is the café still paying for?"),
      pick("A friend says: big shops are cheaper because they have a heart. What's a better reason?", "more customers share their fixed costs", "They may have a heart too. It just isn't what you see on the label.",
        ["they sell worse things", "Take the same loaf from the same bakery. Still cheaper. So?"], ["they're rich enough to", "Would being rich make you sell for less?"]),
      explain("Is a shop dear because its costs are high, or because it can get away with it? Say what you'd look at.", "Something like: the price alone won't tell me. I'd look at what it pays, for rent, late hours and theft, and how few people come in. Then at whether there's anywhere else to go. High costs explain a high price. Nowhere else to go lets it rise above them.",
        "Go back to the water at the station. Which reasons were costs, and which one wasn't?"),
      pick("A town gives one bus company the only licence, so as not to pay for two depots. What would you keep an eye on?", "fares and service, now riders can't switch", "One depot does cost less than two. And nobody can take the riders away. Both are true at once.",
        ["nothing, one depot is cheaper", "It is. What would make the company pass that on?"], ["whether it buys a second depot", "It has no need to. What else might it no longer need to do?"])
    ]],

    // 6 · the margin, trade-off
    [[
      pick("You eat three slices of the same cake. Which would you have given up most easily?", "the third", "Same cake, and each slice is worth a little less than the one before.",
        ["the first", "How hungry were you then?"], ["no difference, it's the same cake", "The cake is the same. Are you, after two slices?"]),
      pick("The speed limit on a road is 90 km/h. At 70 km/h fewer people would die, and everyone knows it. What do you see in the 90 km/h?", "a trade-off somebody made", "Some risk, for some time saved. You may think they chose badly. But 70 km/h would be a trade-off too.",
        ["a mistake", "Then what's right? If 70 km/h, why not 50 km/h?"], ["proof that nobody cares", "Then why have a limit at all?"]),
      pick("Which of these is a choice at the margin?", "one more hour of study, or bed", "One more, or one less. The big words are for speeches.",
        ["education or sleep", "All of one and none of the other? What do you decide tonight?"], ["is health more important than money", "That's a debate. What would a choice look like, on an ordinary day?"]),
      pick("A filter catches 90% of a factory's smoke for €1 million. Catching 99% costs €11 million. What do you notice?", "the last bit is the dearest", "€1 million for the first 90%, and €10 million for the next 9%. It might still be worth it, if the smoke is bad enough.",
        ["99% is eleven times as good", "Eleven times the money. How much more smoke does it catch?"], ["filters aren't worth it", "The first €1 million caught 90%. Was that a bad buy?"])
    ], [
      drawn(explore("study", "Six hours to study for two exams, all on maths now. Move them about and find the most points.",
        "Four hours of maths and two of history is best. Why not three each?", "a third hour of history adds less than a fourth of maths", "2 points against 4 points. Even is fair to the subjects, and costs you 2 points.",
        ["maths matters more", "Nobody said so. What does the next hour add in each?"], ["history isn't worth an hour", "Its first hour adds 5 points. What does the fourth hour of maths add?"])),
      pick("A coffee costs €3. The first is worth €6 to you, the second €4, the third €2. How many coffees do you buy?", "two coffees", "You stop when the next one is worth less than it costs.",
        ["three coffees, together they're worth €12 and cost €9", "True. And the third one, by itself?"], ["one coffee, it's worth the most", "The second costs €3. What is it worth to you?"]),
      pick("Water gets dear. What do you do without first?", "washing the car", "Water matters more than almost anything. That litre didn't.",
        ["drinking", "Which litre of the day would you miss most? And least?"], ["a little of everything, equally", "Is a litre on the car worth as much to you as a litre in the kettle?"]),
      pick("A fire station with three firefighters saves 20 houses a year. With four firefighters it's 26 houses, with five it's 28 houses. What does the fifth one add?", "2 houses", "The first few add the most. Whether 2 houses are worth it depends on what else that wage could do.",
        ["28 houses", "How many were saved before the fifth came?"], ["between 5 and 6 houses", "That's 28 houses shared by five firefighters. What changed when the fifth came?"])
    ], [
      explain("Someone says: if it saves even one life, it's worth it. Answer kindly.", "Something like: I'd want that life saved too. But the same money might save three lives somewhere else, and we can't spend it twice. So I'd ask how many, compared with what else. That isn't cold. It's how you save the most.",
        "Go back to the eight million euros. What did it mean to leave the last million where it saved nobody?"),
      pick("A friend says: teachers matter more than footballers, so why do some footballers earn more? What got mixed up?", "all teachers, and one more teacher", "All teachers together matter far more. But pay is settled one person at a time: what one more brings in, and how hard they are to replace. Whether that's fair is another question.",
        ["nothing, it makes no sense", "Does a club hire all of football, or one player?"], ["how hard each of them works", "If hard work set pay, who would earn the most?"]),
      explain("Why don't you clean your home until it's perfect? Leave out the word margin.", "Something like: the first half hour makes most of the difference. Every half hour after that finds less dust and takes just as much of my evening. I stop when the next one isn't worth it.",
        "Compare the first ten minutes with the last ten. What does each get you?"),
      pick("Half a bridge gets nobody across. Can you still think one bit at a time?", "yes, but here one bit is a whole bridge", "Some bits are big. You still ask what the next one adds, and what else it could have been.",
        ["yes, metre by metre", "What is one more metre worth, if it ends in the air?"], ["no, bridges are all or nothing", "Would a tenth bridge add as much as the first?"])
    ]],

    // 7 · the front page: nothing new, everything mixed
    [[
      pick("Headline: Fans queue all night for tickets at €20. What would you look for first?", "a price below what many would pay", "The queue is doing what the price doesn't.",
        ["a very good show", "Good shows fill seats. Why stand there all night, and not simply pay more?"], ["too few seats in the city", "Would there be a queue at €200?"]),
      pick("Headline: Drought. Olive oil dearer, farmers smile. Which farmers?", "those whose trees still bore fruit", "A headline says farmers, as if they were one person.",
        ["all of them", "What does a dear litre bring to someone with empty trees?"], ["none, a drought is bad news", "And for someone with a full barn?"]),
      pick("Headline: Stores full of unsold sugar. Price unchanged. What's odd?", "the price hasn't moved", "Something is holding it up. That's the story the headline doesn't tell.",
        ["the stores are full", "That happens. What usually follows?"], ["nobody eats sugar any more", "Suppose that's so. What would a seller do about it?"]),
      pick("Headline: New bridge pays for itself. What isn't in the headline?", "what else the money could have done", "A port or a school might have paid for itself twice over.",
        ["how long the bridge is", "Good to know. Would it help you judge the choice?"], ["nothing, it pays for itself", "So might a port. Which would have paid more?"])
    ], [
      explore("harvest", "The rain stayed away, and there are eight loaves for ten families. Find the price at which they go round.",
        "After last year's rain, five loaves went round at €7 a loaf. This year eight loaves go round at €4. What happened to the bakers?", "nothing, there's more bread", "Same bakers, same feelings. Another harvest.",
        ["they've become kinder", "Then how unkind were they last year, exactly?"], ["they sell less than last year", "How many loaves went last year, and how many now?"]),
      pick("Five loaves for ten families, and no way to bake more this week. The state gives every family €3 to spend on bread. What happens?", "the price rises, and five loaves are still five", "Money helps more once bakers can bake more. Given only to the poorest, it could change who eats this week, but not how many.",
        ["everyone eats", "How many loaves did the money bake?"], ["nothing at all", "Everyone has €3 more. Would they offer the same as before?"]),
      chain("A copper mine floods. Follow it to the price of plastic pipes.", [["less copper reaches the market", "What does the flood change first?"], ["copper gets dearer", "There's less of it. What do plumbers see?"], ["more plumbers ask for plastic pipes", "Copper is dear. What would you lay instead?"], ["plastic pipes get dearer", "More people want the same pipes. How does it end?"]],
        "Coffee and tea, in overalls.", ["people need fewer pipes", "Did the flood change how many homes need water?"]),
      pick("Rents are capped and the queue is long. The cap stays. What would shorten the queue?", "more homes to let", "The city could build them itself. That has a cost too, but it's a cost that ends in homes.",
        ["a lower cap", "What did a lower rent do to the two rows?"], ["asking landlords to be fair", "Good if they are. Does it add a flat?"])
    ], [
      explain("Think of the dearest food in your kitchen. What is its price telling you?", "Only you can check this one. Good signs: you named what is scarce in it, what else that could have been used for, and somebody who acts on the price.",
        "Ask what it took to get it to you: whose hours, which land, how far. Which of those is hardest to come by?"),
      pick("An article says: prices rose because shops put them up. What does that explain?", "nothing yet, it says the same thing twice", "It names what happened and gives no reason. Ask what changed.",
        ["who is to blame", "Would shops have liked higher prices last year too?"], ["why it happened", "Try it with rain: it got wet because water fell."]),
      explain("Take the idea you're least sure of. Explain it to a ten-year-old, with an example from none of the lessons.", "If you had to lean on the word itself, you've found the gap. The notebook has it in plain words, and the lesson is still there to play with.",
        "Then that's the one to play with again. Take something from your own week as the example."),
      pick("Bread is short, and everyone has a plan. Which plan adds bread?", "a reason for more people to bake", "The others may still be worth having. They decide who gets the bread there is.",
        ["a law that makes it cheap", "What does a low price tell a baker?"], ["sharing it out equally", "Perhaps a good thing. Are there more loaves afterwards?"])
    ]]
  ];
})();
if (typeof module !== "undefined") module.exports = LessonQuizzes;
