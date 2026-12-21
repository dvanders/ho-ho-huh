// All the words in the game. Edit freely, then restart the server.
// Reviewed 2026-12-20 with a second model for digs, vague asks and talking down; see README.

// hear: [who the chat is with, what you texted (or null), their reply, four readings from warmest to coldest, three clear replies: kind, just information, not happy]
exports.hear = [
  ["Aunt Carol", "Look at our tree!", "That's a lot of lights.", ["Wow, it's gorgeous!", "I counted. There are many.", "Isn't that a bit much?", "Show-off."], ["I love how bright it is!", "How many strings is that? I want to buy some too.", "Bright lights give me a headache. Could we dim them during dinner?"]],
  ["Mom", "We'll be there at six!", "OK.", ["Perfect, see you then!", "Got it.", "I was hoping for earlier.", "I'm annoyed with you."], ["Six is great. Can't wait!", "Got it, six. I'll plan dinner for then.", "I was hoping for earlier. Could you make it by four?"]],
  ["Your brother", "I'm cooking Christmas dinner this year.", "Do you need help?", ["I'd love to join in!", "Just checking.", "You can't manage it alone.", "You'll do it wrong."], ["I'm free that day. Give me a job!", "Tell me if you want help. Either way is fine.", "I worry it's a lot for one person. Can I make two of the dishes?"]],
  ["Grandma", "Thank you for the sweater!", "You can return it.", ["I want you to have something you love.", "The receipt's in the box.", "You don't sound happy with it.", "I knew you'd complain."], ["So glad you like it! If the size is off, the receipt's in the box.", "The receipt is in the box, in case you need it.", "I felt unsure if you liked it, and I want you to enjoy it. Could you tell me honestly if you'd rather swap it?"]],
  ["Dad", "Crazy week at work. Barely keeping up.", "Are you still coming?", ["I can't wait to see you!", "I'm counting chairs.", "You often cancel.", "I'd rather you didn't."], ["I can't wait to see you! Still on for the 25th?", "I'm counting chairs. Are you coming on the 25th?", "I feel anxious when plans are up in the air. Could you tell me by Thursday if you're coming?"]],
  ["Your sister", "I'm bringing dessert. I baked a cake!", "Oh, you made it yourself.", ["I'm impressed!", "I noticed it's homemade.", "I'm a little worried.", "You should have bought one."], ["You baked? I can't wait to try it!", "Good to know it's homemade. Does it have nuts?", "I'm worried one cake won't be enough for everyone. Could I bring a pie as backup?"]],
  ["Family chat", "Just woke up. Coming down now.", "You're awake.", ["Yay, now we can start!", "Good to know.", "We've all been waiting.", "You're so lazy."], ["Morning! We saved you pancakes.", "Morning. We start presents at nine.", "I got impatient waiting to start. Next time, could you tell us if you want to sleep in?"]],
  ["Your partner", "What do you want for Christmas?", "Don't get me anything.", ["Being with you is enough.", "I truly don't need a thing.", "Get me something. Surprise me.", "You always get it wrong."], ["I mean it, no gift. Come for a walk with me instead.", "I truly don't need a gift this year. Not upset, just keeping it simple.", "I feel stressed about guessing gifts. Could we swap short wish lists this year?"]],
  ["Family chat", "Dinner was amazing. Thank you!", "Who's doing the dishes?", ["I'll wash if someone dries!", "Just making a plan.", "Not me again, please.", "None of you ever help."], ["I'll wash. Can someone dry?", "We need two people for dishes. Who's in?", "I'm tired from doing dishes the last two nights. Could two other people take tonight?"]],
  ["Your cousin", "I made a Christmas playlist for tomorrow.", "Is it the same one as last year?", ["I loved that one!", "I honestly can't remember.", "We've heard it a lot.", "Please don't play it."], ["I loved last year's playlist! Can't wait to hear it.", "Is it last year's list or a new one? Just curious.", "I got tired of last year's list. Can I add five songs?"]],
  ["Uncle Joe", "Heading home now. Thanks for having us!", "Leaving already?", ["I'll miss you!", "What time is it?", "You only just got here.", "You never make an effort."], ["So glad you came. Get home safe!", "Oh, is it that late? What time is it?", "I'm sad you're going so soon. Could you stay longer next time?"]],
  ["Mom", null, "Can we talk about Christmas?", ["I have a fun idea!", "We need to pick a time.", "I'm not happy with the plan.", "You're in trouble."], ["I have a fun idea for Christmas! Call me tonight?", "Can we pick a time for Christmas dinner? Nothing bad.", "I'm stressed about the Christmas schedule. Can we talk tomorrow at four?"]],
  // everyday ones
  ["Mom", "I got a B on the math test.", "A B?", ["Wait, really? That's awesome!", "Just checking I read that right.", "You usually do better.", "That's disappointing."], ["A B! I'm so proud of how hard you worked!", "Got it, a B. How are you feeling about it?", "I'm worried about your grade before finals. Could we go over the missed questions together?"]],
  ["Your brother", "Can I borrow your charger?", "Sure.", ["Of course, grab it!", "Yes, it's on my desk.", "Fine, I guess.", "Don't break it again."], ["Of course! It's on my desk.", "Yes. It's on my desk, grab it whenever.", "I worry about losing my charger. Could you put it back on my desk by nine?"]],
  ["Family chat", "Running 15 minutes late, sorry!", "We'll wait.", ["Take your time, drive safe!", "Got it, we'll start at 6:15.", "You're holding everyone up.", "You're so inconsiderate."], ["Drive safe! We're happy to wait for you.", "Got it. We'll hold dinner until 6:15.", "I'm getting really hungry. Could we start eating and save you a warm plate?"]],
  ["Your sister", "I cleaned the kitchen!", "I saw.", ["It looks amazing!", "Yep, I noticed.", "You missed a bunch of spots.", "About time."], ["I saw. It looks spotless! Thank you!", "I saw. Thanks for letting me know.", "Thank you for cleaning. The counters still feel sticky to me. Could you wipe them down too?"]],
  ["Dad", "Can we move Sunday dinner to Saturday?", "If you want.", ["Saturday works great for me!", "Either day fits my calendar.", "I'd rather not, honestly.", "You change plans too much."], ["Saturday sounds great! Let's do it.", "Either day works for me. Saturday is fine.", "I'm worn out on Saturdays after work. Could we keep Sunday, or do lunch instead?"]],
  ["Family chat", "Anyone want to go to the movie tonight?", "Maybe.", ["I'd love to if I finish work!", "I need to check my schedule.", "I don't really want to go.", "Stop asking me."], ["I'd love to! Let me check my shift and text you by four.", "Not sure yet. I'll check my schedule and tell you by four.", "I'm too tired for a late movie tonight. Could we go tomorrow instead?"]],
  ["Your teen", "Did you take out the trash?", "I'm doing it.", ["On it right now!", "It's next on my list.", "Stop nagging me.", "Get off my back."], ["Grabbing it right now!", "I'll take it out right after this video, in five minutes.", "I get stressed when I'm reminded while I'm busy. Could you give me until seven before checking in?"]],
  ["Your partner", "I'm staying late at work again tonight.", "Have fun.", ["Hope it goes smoothly!", "Okay, see you later.", "I'm annoyed you're late again.", "You care more about work than me."], ["Hope work goes smoothly! I'll save you dinner.", "Got it, thanks for the heads-up. See you tonight.", "I feel lonely when you work late. Could we eat breakfast together tomorrow?"]],
  ["Aunt Lisa", "Do you want me to bring salad for Christmas?", "Whatever is easiest.", ["You're so thoughtful, anything helps!", "Truly, pick whatever saves you time.", "I don't really want salad.", "Why are you making me decide?"], ["That's so kind! Bring whatever is easiest for you.", "Salad or rolls, either works. Pick whichever is faster.", "I'm overwhelmed planning the menu. Could you bring a green salad, so I can check it off my list?"]],
  ["Your cousin", "Want to ride together to Grandma's?", "I'll drive myself.", ["I want to save you the detour!", "I'm leaving from a different place.", "I don't want to ride with you.", "I'm mad at you."], ["Thanks for offering! I'll drive, so you don't have to detour.", "I'm coming straight from work, so I'll drive myself. See you there!", "I get anxious when I can't leave when I need to. I'll drive myself, so I can head out early if I get tired."]],
  ["Mom", "I left the groceries in the car.", "Thanks for telling me.", ["You're a lifesaver for shopping!", "Got it, I'll grab them.", "Why didn't you bring them in?", "You're so lazy."], ["Thanks for shopping! I'll bring them in.", "Got it. I'll go grab them now.", "I'm tired from cooking. Could you carry them in, please?"]],
  ["Family chat", "Who left the porch light on?", "Me.", ["Oops, happy to turn it off!", "Just answering your question.", "Why does it matter?", "Stop policing the house."], ["That was me. Going to turn it off now!", "Me. I left it on because not everyone is home yet.", "I felt blamed when that went to the whole chat. Next time, could you just ask someone to switch it off?"]]
];

// say: [sentence, [warm, plain, annoyed], [the little story the speaker imagines for each one]]. Used with feeling and as a robot.
exports.say = [
  ["You're wearing that sweater.", ["I love that sweater!", "I see you picked that one.", "Please go and change."],
    ["They come downstairs in the sweater you knitted for them. You are thrilled.", "You're checking that everyone has warm clothes for the walk. You feel neutral.", "Family photo in five minutes, and they picked the one with the stain. You are frustrated."]],
  ["Did you wrap this yourself?", ["It's beautiful!", "I'm wondering if the shop did it.", "It looks like a raccoon did it."],
    ["The wrapping is perfect, with a hand-tied bow. You are amazed.", "The paper looks like the shop's. You are simply curious.", "The paper is torn, and you can already see what your gift is. You are disappointed."]],
  ["There's more turkey.", ["Please, have seconds!", "This is information. Turkey exists.", "Nobody is eating what I cooked."],
    ["Your guest loved dinner and their plate is empty. You feel generous.", "Someone asked what's left in the kitchen. You are just reporting.", "You cooked for six hours, and everyone is filling up on chips. You are hurt."]],
  ["You remembered.", ["I'm so touched.", "Oh, you grabbed it.", "For once in your life."],
    ["They brought the exact candy you loved as a kid. You are deeply touched.", "You asked them to bring ice, and they walk in holding a bag. You feel neutral.", "They forgot your birthday last month, and they remembered this a day late. You are still hurt."]],
  ["Is that the last cookie?", ["Go on, you have it!", "I'm counting the cookies.", "You ate them all."],
    ["You see them eyeing it, and you want them to have it. You feel generous.", "You're writing the shopping list and need a number. You feel neutral.", "You baked two dozen this morning and got only one. You are mad."]],
  ["Nice tree.", ["Best tree ever!", "I confirm it is a tree.", "It's crooked and half dead."],
    ["You walk in and the tree takes your breath away. You are delighted.", "You're a polite guest making small talk. You feel neutral.", "It's leaning, brown, and dropping needles on your coat. You think it's awful."]],
  ["You're sitting there?", ["Yay, next to me!", "I'm working out the seating.", "That's my chair."],
    ["Your favorite person just picked the seat beside you. You are happy.", "You're putting out name cards and need to know. You feel neutral.", "You got up for one minute, and they took your spot. You are annoyed."]],
  ["Look who's here.", ["I'm so happy to see you!", "Oh, you're home.", "You're an hour late."],
    ["The door opens. It's the cousin you haven't seen in two years. You are overjoyed.", "You're reading in the hall and glance up as someone walks in. You feel neutral.", "Dinner went cold waiting for them, and they stroll in an hour late. You are irritated."]],
  ["I'll just do it.", ["Relax, I've got this!", "I happen to be closest.", "You're taking forever."],
    ["They look exhausted, and you want to give them a rest. You feel caring.", "You're standing right next to it anyway. You have no feelings about it.", "You asked three times and nobody moved. You are fed up."]],
  ["You shouldn't have.", ["I love it, thank you!", "It's just the polite thing to say.", "I really wish you hadn't."],
    ["You open a beautiful, thoughtful gift. You are moved.", "A neighbor hands you a small box of chocolates. You say the polite thing. You feel neutral.", "They gave your four-year-old a full drum kit. You are stressed."]],
  ["Another board game?", ["Yes! Deal me in!", "I'm checking the schedule.", "Please, no more."],
    ["You've been hoping all evening that someone would suggest it. You are excited.", "You're working out when to serve dessert. You feel neutral.", "It has been four hours of games, and you want your bed. You are worn out."]],
  ["You're up early.", ["Lovely, have coffee with me!", "I looked at the clock.", "You woke the whole house."],
    ["You love quiet mornings, and now you have company. You are pleased.", "You glance at the clock. Six a.m. It's just an observation.", "Their stomping woke you, and the baby. You are grumpy."]],
  ["Are you going to finish that?", ["I can wrap it up for you!", "Can I take your plate?", "You left so much behind."],
    ["They leave soon, and you'd like to pack it for their trip. You feel caring.", "You're clearing the table and checking which plates are done. You feel neutral.", "You cooked their favorite dish, and most of it is still sitting there. You feel let down."]],
  ["So that's the plan.", ["I love this plan!", "I'm checking I understood.", "This plan is terrible."],
    ["Everyone at your place, games, then a walk. It sounds perfect. You are excited.", "There were a lot of details, and you want to be sure you have them. You feel neutral.", "Six hours of driving and three houses in one day. You are dreading it."]],
  ["You got me socks.", ["I adore socks!", "I have identified the item.", "Socks. Again."],
    ["Thick, fuzzy socks, and your feet are always cold. You are delighted.", "Grandma can't see what you unwrapped, so you tell her. You feel neutral.", "You asked for one thing. You got socks, for the third year running. You are let down."]],
  ["We should do this again.", ["Best Christmas ever!", "Let's pick a date.", "Let's never do this again."],
    ["It's the best day you've had all year. You are glowing.", "It was fine, and you like to plan ahead. You feel neutral.", "Burnt food, a power cut, and the dog got sick. You are completely drained."]],
  // everyday ones
  ["You're still here.", ["I'm so glad you stayed!", "I thought you already left.", "Why haven't you left yet?"],
    ["You thought your favorite cousin had gone home, and they're still on the couch. You are thrilled.", "You walk into the hall to lock up and see them tying their shoes. You feel neutral.", "It's past midnight, you have work at six, and they're starting another story. You are exhausted."]],
  ["You didn't have to do that.", ["That was so sweet of you!", "That wasn't on your list.", "I wish you hadn't touched it."],
    ["They shoveled your whole driveway before you woke up. You are touched.", "They sorted the recycling even though it was your turn. You feel neutral.", "They reorganized your desk, and now you can't find your keys or your notes. You are frustrated."]],
  ["That's different.", ["Ooh, I love how creative that is!", "I haven't seen that before.", "I really don't like it."],
    ["They painted the hallway a bright, cheerful color and it looks great. You are impressed.", "They tried a new brand of pasta sauce. It tastes fine, just new. You feel neutral.", "They swapped the family stuffing recipe for one full of raisins. You are disappointed."]],
  ["You're quiet today.", ["Just checking in. Are you okay?", "I noticed the room is calm.", "Why are you sulking?"],
    ["Your sibling looks tired, and you want them to know you care. You feel gentle.", "You're driving together and realize nobody has spoken in ten minutes. You feel neutral.", "You've been trying to chat all morning and only get one-word answers back. You are irritated."]],
  ["I thought you knew.", ["Oh no, I'm sorry I forgot to tell you!", "I assumed someone texted you.", "I already told you. Twice."],
    ["Dinner moved up an hour, and you feel terrible that they missed the message. You feel sorry.", "It was posted in the family group chat yesterday. You're just explaining. You feel neutral.", "You told them twice this week and wrote it on the fridge. You are fed up."]],
  ["Good luck with that.", ["You've got this! I'm rooting for you!", "Hope it goes well.", "That's going to fail."],
    ["Your teen is heading out for their big music audition. You feel proud.", "A neighbor mentions they're painting their garage this weekend. You feel neutral.", "They want to build a huge bookshelf in twenty minutes without the instructions. You are doubtful."]],
  ["You're going out like that?", ["Wow, you look awesome!", "Just checking. It's cold outside.", "You look ridiculous."],
    ["They walk out dressed up for a party and look fantastic. You are amazed.", "It's freezing outside and they don't have a coat. You're just checking. You feel neutral.", "You're all going to a nice restaurant, and they put on muddy yard boots. You are annoyed."]],
  ["That was fast.", ["Awesome job, you nailed it!", "Oh, you're done already.", "You rushed it and it shows."],
    ["They fixed the broken cabinet door in five minutes flat. You are impressed.", "They finished their homework twenty minutes earlier than usual. You feel neutral.", "They said they cleaned the bathroom in two minutes, and wet towels are still on the floor. You are annoyed."]],
  ["We can talk about it later.", ["I care, and I want to give this real time.", "Let's pause until we're home.", "Drop it right now."],
    ["Your kid wants to talk about something important, and guests are at the door. You feel caring.", "You need to pick a trip date, and dinner is ready now. You feel neutral.", "They brought up a touchy subject right in the middle of opening presents. You are tense."]],
  ["You made this?", ["This is incredible!", "Did you cook this or buy it?", "What on earth is in this?"],
    ["You take a bite of the pie, and it's the best thing you've ever tasted. You are delighted.", "You see a new dip on the table and wonder who brought it. You feel neutral.", "It's bright green, smells like burnt garlic, and is bubbling on the stove. You are uneasy."]],
  ["Here we go.", ["Yay, it's finally starting!", "Okay, time to begin.", "Oh no, not this again."],
    ["The lights go down and everyone's favorite holiday movie starts. You are excited.", "Everyone is buckled in the car, and you pull out of the driveway. You feel neutral.", "The smoke alarm goes off for the third time while you're cooking. You are fed up."]],
  ["Take your time.", ["No rush at all, enjoy yourself!", "We have plenty of time.", "Hurry up already!"],
    ["Grandpa is telling a favorite story and you love listening. You feel relaxed.", "The movie doesn't start for forty minutes, and the theater is five minutes away. You feel neutral.", "You've been standing by the door in your heavy coat for ten minutes while they hunt for one shoe. You are impatient."]]
];

// later: what the speaker could say a week later, at a calm moment, if their story was the unhappy one
exports.later = {
  "You're wearing that sweater.": "I got stressed before the family photo and fussed about clothes. Next year, could we pick photo outfits the night before?",
  "Did you wrap this yourself?": "I felt disappointed when my gift showed through the paper early. Next year, could we use gift bags so it stays a surprise?",
  "There's more turkey.": "I worked hard on dinner and felt hurt when people filled up on chips. Could we hold the snacks next year?",
  "You remembered.": "I felt hurt when my birthday and our anniversary slipped by. They mean a lot to me. Could we put them on our shared calendar?",
  "Is that the last cookie?": "I was sad that I baked those cookies and only got one. Next time, could we set a few aside for the baker?",
  "Nice tree.": "I got nervous seeing how dry the tree was. Dry trees worry me. Want to go pick one together next year?",
  "You're sitting there?": "I got annoyed when I lost my spot on the couch. Next time, could I leave my blanket there to save it?",
  "Look who's here.": "When you're an hour late, dinner goes cold and I feel unimportant. Could you text if you're running late?",
  "I'll just do it.": "I asked three times and felt ignored. Could you answer when I ask, even if it's 'in ten minutes'?",
  "You shouldn't have.": "The drum kit was generous, and I felt overwhelmed by how loud it is. Could you check with us before buying loud gifts?",
  "Another board game?": "I love playing games, and after two hours I get worn out. Next time, could we plan a stop time for me?",
  "You're up early.": "I was wiped out after the baby and I got woken early. Could we keep the hall quiet until seven?",
  "Are you going to finish that?": "I felt let down when so much of dinner went untouched. Next time, could you tell me which dishes you're excited to eat?",
  "So that's the plan.": "I was wiped out after three houses in one day. Could we do two next year?",
  "You got me socks.": "Thank you for the gift. I did feel let down that it wasn't from my wish list. Next year, could I send you three ideas to choose from?",
  "We should do this again.": "That day was rough for me. Can we talk about what would make next year easier?",
  "You're still here.": "I loved hanging out, and I get worn out late at night. Next time, could we wrap up by ten?",
  "You didn't have to do that.": "I got stressed when my desk was moved, because I couldn't find my things. Could you ask me before tidying my space?",
  "That's different.": "I missed the classic stuffing. It's my favorite part of dinner. Next year, could we make a small pan of the old recipe too?",
  "You're quiet today.": "I felt shut out when it was hard to chat that morning. Next time you need quiet, could you just tell me?",
  "I thought you knew.": "I got frustrated repeating the plan. Could we put family start times on one shared calendar?",
  "Good luck with that.": "I got worried when we skipped the instructions, because I didn't want the shelf to break. Next time, could we read step one together?",
  "You're going out like that?": "I felt embarrassed walking into a nice restaurant next to muddy boots. Next time, could we agree beforehand on how dressed up to get?",
  "That was fast.": "I got frustrated when the towels were still on the floor. When you clean the bathroom, could you hang them up too?",
  "We can talk about it later.": "I got tense when a touchy subject came up in front of everyone. Could we save big talks for after the guests leave?",
  "You made this?": "New dishes make me nervous. I'm picky about strong flavors. Next time, could you tell me what's in it?",
  "Here we go.": "I get frazzled when the smoke alarm keeps going off. Next time, could someone open the windows before I start cooking?",
  "Take your time.": "I get hot and impatient waiting by the door in my coat. Next time, could you tell me when you're five minutes from ready?"
};

// fix: [what slipped out, what you really mean, the elf's version (talks down to the listener), a clear and kind one]
exports.fix = [
  ["Fine, I'll do everything myself.", "I'd like someone to set the table.", "Do you know where the forks go? I can show you. Slowly.", "Could someone set the table? My hands are full."],
  ["Nice of you to show up.", "I was worried when you were late.", "Clocks are easy once you practice!", "I was worried about you. I'm glad you're here."],
  ["Whatever you want.", "I truly don't mind which movie we watch.", "You choose. I know it matters a lot to you, sweetie.", "I'm happy with either one. You pick!"],
  ["It's loud in here.", "I need ten quiet minutes. I'm not upset.", "Some of us learned to use our indoor voices.", "I need ten quiet minutes. Not upset, back soon!"],
  ["You're on your phone.", "I'd like to play a game with you.", "There's a whole real world out here, you know.", "Want to play a game with me when you're done?"],
  ["Did you even read my message?", "I need to know if you're bringing dessert.", "I'll type slowly so you can follow this time.", "Are you bringing dessert? I'm shopping at five."],
  ["Must be nice to relax.", "I need a break. I'd like you to take over.", "One day you'll understand what hard work is.", "I need a break. Could you take over for 20 minutes?"],
  ["Interesting gift.", "I don't know what it is, but I'm curious.", "Did you find this all by yourself? Clever you!", "I don't know what it is yet. Show me!"],
  ["Forget it.", "That hurt. I want to talk, but later.", "I'll wait until you can have a grown-up conversation.", "That stung. Can we talk about it after dinner?"],
  ["You should probably slow down.", "Icy roads scare me when you're driving.", "Ice is slippery, remember? We've been over this.", "Icy roads scare me. Would you go slower for me?"],
  ["I guess I'll just eat alone.", "I feel lonely and want to eat dinner together.", "Families eat together, sweetie. It's what grown-ups do.", "I miss eating together. Could we all sit at the table for twenty minutes?"],
  ["No, it's fine. Really.", "I'm upset about what happened, and I need a few minutes before talking.", "I need a time-out from you. Try to behave while I'm gone.", "I'm actually upset right now. Could I take ten minutes, and talk after?"],
  ["You didn't have to shout.", "Sudden loud voices startle me, and I want to talk calmly.", "Inside voice, please. Like we practiced.", "Loud voices stress me out. Could we lower our voices and talk this through?"],
  ["Are you even listening to me?", "This matters to me, and I want your full attention.", "Eyes up here. Listening is a skill. You'll get there.", "This really matters to me. Could you pause the TV for two minutes?"],
  ["Nobody ever tells me anything.", "I felt left out when the plan changed without me.", "Group chats have an 'add person' button. I can show you how it works.", "I felt left out when the time changed. Could you add me to the group text?"],
  ["Do whatever you want, I don't care.", "I'm tired of deciding, and I want you to pick dinner.", "You pick dinner. Go on, I believe in you.", "I'm too tired to decide tonight. Could you pick dinner for us?"],
  ["You're STILL not ready?", "I'm nervous we'll be late, and I want to know when we can leave.", "Do you need help reading the clock, or just with your shoes?", "I'm anxious about being late. How many more minutes do you need?"],
  ["Thanks for nothing.", "I felt overwhelmed cleaning up alone and wanted help.", "Cleaning is a job for the whole family. Let me explain how a trash bag works.", "I felt overwhelmed cleaning up alone. Could you take out the trash for me?"]
];

// ask: [who says it to you, what they say, the snap reply, one curious question that checks instead]
exports.ask = [
  ["Your dad", "You're home late.", "So what? I'm an adult.", "Were you worried, or just noticing?"],
  ["Your sister", "Nice haircut.", "What's wrong with it?", "Thanks! Do you really like it, or are you teasing?"],
  ["Your mom", "Are you wearing that?", "What's THAT supposed to mean?", "Is it too casual for tonight, or are you just asking?"],
  ["Your partner", "Fine.", "Fine! Be like that.", "Is that a happy fine, or a not-really fine?"],
  ["Your brother", "Must be nice.", "Oh, here we go.", "I can't tell how you mean that. Are you annoyed with me?"],
  ["Grandpa", "You've changed.", "And you haven't.", "In a good way? Tell me what you see."],
  ["Your teen", "Whatever.", "Don't you 'whatever' me!", "I can't tell if you're upset or just done talking. Which is it?"],
  ["Your aunt", "Interesting choice.", "Nobody asked you.", "Do you like it, or would you have picked something else?"],
  ["Your cousin", "You're so quiet.", "Sorry I'm so boring.", "Are you checking I'm okay, or would you like me to join in more?"],
  ["Your friend", "K.", "Wow. Okay then.", "Short reply! All good, or bad timing?"]
];

// phrases: candidates for the family's own check-in question, voted on at the end
exports.phrases = [
  "How did you mean that?",
  "Quick check: are you upset with me?",
  "I can't tell how you mean that. Help me out?",
  "Friendly, neutral or grumpy?",
  "Can you say more?",
  "Tone check!"
];

// when: [a moment, one idea for what to do]. Players pick: say it now, take ten minutes, or wait for a calm day.
exports.when = [
  ["Christmas morning. You unwrap socks, for the third year running. Everyone is watching.", "Many people would wait. In the moment, something true and kind: “Thank you for thinking of me.” A week later: “Next year, could I send you three ideas to choose from?”"],
  ["Your brother arrives an hour late. Dinner is cold. Everyone is already at the table.", "A short, true thing now: “Glad you're here. Let's eat.” The rest tomorrow: “When you're late I feel unimportant. Could you text me next time?”"],
  ["Someone makes a joke about you at dinner. It stings. Everyone laughs.", "A pause helps. Ten minutes later, in private: “That joke stung. Please don't joke about that.”"],
  ["You ask about the trash. Your teen snaps: “Get off my back!”", "Take ten minutes so you're both calm. Then: “I didn't mean to nag. When is a good time for me to ask?”"],
  ["The stove is on, and the pan is starting to smoke.", "Now! Safety can't wait: “The pan is smoking. Turn it off!”"],
  ["You sent a long, heartfelt text. The reply is: “k.”", "Before you decide what it means, ask now: “Short reply! All good, or is it a bad time?”"],
  ["A guest keeps feeding the dog from the table. The dog was sick last time.", "Now, and kindly, because it can't wait: “Please don't feed him. It makes him sick. Thank you!”"],
  ["Your partner forgot to pick up the dessert. Guests arrive in five minutes.", "Fix the problem now, talk later. Now: “Can you run and get one?” Tomorrow: “I got stressed. Could we share a list next time?”"],
  ["You're in the middle of an argument, and you feel like crying or shouting.", "Take ten minutes, and say so: “I'm too upset to talk well. I'll be back in ten minutes.”"],
  ["Grandma says something about your haircut that hurts. She's leaving in an hour.", "No single right answer. One idea, soon and gently, in private: “That comment about my hair hurt a little. I like it this way.”"]
];

exports.tips = [
  "Your first reading is a guess. Ask before you assume.",
  "Text hides your tone. Add a few extra words.",
  "A blank face gets filled in, often the worst way.",
  "Say what you feel, not what they did wrong.",
  "Ask for one clear thing.",
  "Leave out “always”, “never” and “obviously”.",
  "If you're not upset, say so.",
  "Hard talks go better later, when everyone is calm."
];

// more.js holds a second, larger batch in the same formats
const M = require('./more.js');
for (const k of ['hear', 'say', 'fix', 'ask', 'when']) exports[k] = exports[k].concat(M[k]);
Object.assign(exports.later, M.later);

// stories.js holds the full stories for every acting sentence
const S = require('./stories.js');
exports.say = exports.say.map(x => [x[0], x[1], S[x[0]] || x[2]]);

// context.js adds the situation to each rewriting and checking line, as a fifth item
const X = require('./context.js');
exports.fix = exports.fix.map(x => [...x, X.fix[x[0]] || '']);
exports.ask = exports.ask.map(x => [...x, X.ask[x[1]] || '']);
exports.hear = exports.hear.map(x => x[1] ? x : [x[0], X.sent[x[2]] || null, ...x.slice(2)]);
