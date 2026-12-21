// All the words in the game. Edit freely, then restart the server.
// hear: [who the chat is with, what you texted (or null), their reply, four readings from warmest to coldest, three clear replies: kind, just information, not happy]
exports.hear = [
  ["Aunt Carol", "Look at our tree!", "That's a lot of lights.", ["Wow, it's gorgeous!", "I counted. There are many.", "Isn't that a bit much?", "Show-off."], ["I love how bright it is!", "How many strings is that? I want to buy some too.", "It's a bit bright for me. Could we dim them during dinner?"]],
  ["Mom", "We'll be there at six!", "OK.", ["Perfect, see you then!", "Got it.", "I was hoping for earlier.", "I'm annoyed with you."], ["Six is great. Can't wait!", "Got it, six. I'll plan dinner for then.", "I was hoping for earlier. Could you make it by four?"]],
  ["Your brother", "I'm cooking Christmas dinner this year.", "Do you need help?", ["I'd love to join in!", "Just checking.", "You can't manage it alone.", "You'll do it wrong."], ["I'm free that day. Give me a job!", "Tell me if you want help. Either way is fine.", "I worry it's a lot for one person. Can I make two of the dishes?"]],
  ["Grandma", "Thank you for the sweater!", "You can return it.", ["I want you to have something you love.", "The receipt's in the box.", "You don't sound happy with it.", "I knew you'd complain."], ["So glad you like it! If the size is off, the receipt's in the box.", "The receipt is in the box, in case you need it.", "I wasn't sure you liked it. Tell me honestly, I won't mind."]],
  ["Dad", "Crazy week at work. See you on the 25th.", "Are you still coming?", ["I can't wait to see you!", "I'm counting chairs.", "You often cancel.", "I'd rather you didn't."], ["I can't wait to see you! Still on for the 25th?", "I'm counting chairs. Are you coming on the 25th?", "You've cancelled before, and it hurt. Please tell me for sure."]],
  ["Your sister", "I'm bringing dessert. I baked a cake!", "Oh, you made it yourself.", ["I'm impressed!", "I noticed it's homemade.", "I'm a little worried.", "You should have bought one."], ["You baked? I can't wait to try it!", "Good to know it's homemade. I'll skip buying one.", "I'm a bit nervous after last year's cake. Could we have a backup?"]],
  ["Family chat", "Just woke up. Coming down now.", "Good morning. Finally.", ["Yay, now we can start!", "We've been up a while.", "We've all been waiting.", "You're so lazy."], ["Morning! We saved you pancakes.", "Morning. We start presents at nine.", "We've been waiting an hour. Please come down now."]],
  ["Your partner", "What do you want for Christmas?", "Don't get me anything.", ["Being with you is enough.", "I truly don't need a thing.", "Get me something. Surprise me.", "You always get it wrong."], ["I mean it, no gift. Come for a walk with me instead.", "I truly need nothing this year.", "Last year's gift felt rushed, and that stung. I'd rather have none."]],
  ["Family chat", "Dinner was amazing. Thank you!", "Who's doing the dishes?", ["I'll wash if someone dries!", "Just making a plan.", "Not me again, please.", "None of you ever help."], ["I'll wash. Can someone dry?", "We need two people for dishes. Who's in?", "I did them the last two nights. I'd like someone else to do them tonight."]],
  ["Your cousin", "I made a Christmas playlist for tomorrow.", "Is it the same one as last year?", ["I loved that one!", "I honestly can't remember.", "We've heard it a lot.", "Please don't play it."], ["Fun! Could we add a few new songs?", "Is it last year's list or a new one? Just curious.", "I got tired of last year's list. Can I add some songs?"]],
  ["Uncle Joe", "Heading home now. Thanks for having us!", "Leaving already?", ["I'll miss you!", "What time is it?", "You only just got here.", "You never make an effort."], ["So glad you came. Get home safe!", "Oh, is it that late? What time is it?", "I'm sad you're going so soon. Could you stay longer next time?"]],
  ["Mom", null, "We need to talk about Christmas.", ["I have a fun idea!", "We need to pick a time.", "I'm not happy with the plan.", "You're in trouble."], ["I have a fun idea for Christmas! Call me?", "Can we pick a time for Christmas dinner? Nothing bad.", "I'm not happy with the Christmas plan. Can we talk tomorrow?"]]
];
// say: [sentence, [warm, plain, annoyed], [the little story the speaker imagines for each one]]. Used with feeling and as a robot.
exports.say = [
  ["You're wearing that sweater.", ["I love that sweater!", "I see you picked that one.", "Please go and change."],
    ["They come downstairs in the sweater you knitted for them. You are thrilled.", "You're packing for the trip and noting what everyone has on. You feel nothing much.", "Family photo in five minutes, and they picked the one with the stain. You are exasperated."]],
  ["Did you wrap this yourself?", ["It's beautiful!", "I'm wondering if the shop did it.", "It looks like a raccoon did it."],
    ["The wrapping is perfect, with a hand-tied bow. You are amazed.", "The paper looks like the shop's. You are simply curious.", "There is tape everywhere and half the gift is showing. You are not impressed."]],
  ["There's more turkey.", ["Please, have seconds!", "This is information. Turkey exists.", "Nobody is eating what I cooked."],
    ["Your guest loved dinner and their plate is empty. You feel generous.", "Someone asked what's left in the kitchen. You are just reporting.", "You cooked for six hours, and everyone is filling up on chips. You are hurt."]],
  ["You remembered.", ["I'm so touched.", "I wasn't sure you would.", "For once in your life."],
    ["They brought the exact candy you loved as a kid. You are deeply touched.", "You'd guessed it was fifty-fifty that they'd forget. You are mildly surprised.", "They forgot three years in a row. This year they remembered, an hour late. You are still sore."]],
  ["Is that the last cookie?", ["Go on, you have it!", "I'm counting the cookies.", "You ate them all."],
    ["You see them eyeing it, and you want them to have it. You feel kind.", "You're writing the shopping list and need a number. You feel nothing much.", "You baked two dozen this morning and got exactly one. You are cross."]],
  ["Nice tree.", ["Best tree ever!", "I confirm it is a tree.", "It's crooked and half dead."],
    ["You walk in and the tree takes your breath away. You are delighted.", "You're a polite guest making small talk. You feel neutral.", "It's leaning, brown, and dropping needles on your coat. You think it's awful."]],
  ["You're sitting there?", ["Yay, next to me!", "I'm working out the seating.", "That's my chair."],
    ["Your favourite person just picked the seat beside you. You are happy.", "You're putting out name cards and need to know. You feel neutral.", "You got up for one minute, and they took your spot. You are annoyed."]],
  ["Look who's here.", ["I'm so happy to see you!", "I'm telling the others.", "You're an hour late."],
    ["The door opens. It's the cousin you haven't seen in two years. You are overjoyed.", "Someone has arrived, and you're letting the kitchen know. You feel neutral.", "Dinner went cold waiting for them, and they stroll in an hour late. You are irritated."]],
  ["I'll just do it.", ["Relax, I've got this!", "I happen to be closest.", "You're taking forever."],
    ["They look exhausted, and you want to give them a rest. You feel caring.", "You're standing right next to it anyway. You have no feelings about it.", "You asked three times and nobody moved. You are fed up."]],
  ["You shouldn't have.", ["I love it, thank you!", "It's just the polite thing to say.", "I really wish you hadn't."],
    ["You open a beautiful, thoughtful gift. You are moved.", "A neighbour hands you a small box of chocolates. You say the polite thing. You feel neutral.", "They gave your four-year-old a full drum kit. You are dismayed."]],
  ["Another board game?", ["Yes! Deal me in!", "I'm checking the schedule.", "Please, no more."],
    ["You've been hoping all evening that someone would suggest it. You are excited.", "You're working out when to serve dessert. You feel neutral.", "It has been four hours of games, and you want your bed. You are worn out."]],
  ["You're up early.", ["Lovely, have coffee with me!", "I looked at the clock.", "You woke the whole house."],
    ["You love quiet mornings, and now you have company. You are pleased.", "You glance at the clock. Six a.m. It's just an observation.", "Their stomping woke you, and the baby. You are grumpy."]],
  ["Are you going to finish that?", ["I can wrap it up for you!", "I'd like it if you don't want it.", "You took too much."],
    ["They leave soon, and you'd like to pack it for their trip. You feel caring.", "You're still hungry, and it looks good. You are hopeful.", "They piled their plate high, and others went without. You are irritated."]],
  ["So that's the plan.", ["I love this plan!", "I'm checking I understood.", "This plan is terrible."],
    ["Everyone at your place, games, then a walk. It sounds perfect. You are excited.", "There were a lot of details, and you want to be sure you have them. You feel neutral.", "Six hours of driving and three houses in one day. You are dreading it."]],
  ["You got me socks.", ["I adore socks!", "I have identified the item.", "Socks. Again."],
    ["Thick, fuzzy socks, and your feet are always cold. You are delighted.", "Grandma can't see what you unwrapped, so you tell her. You feel neutral.", "You asked for one thing. You got socks, for the third year running. You are let down."]],
  ["We should do this again.", ["Best Christmas ever!", "Let's pick a date.", "Let's never do this again."],
    ["It's the best day you've had all year. You are glowing.", "It was fine, and you like to plan ahead. You feel neutral.", "Burnt food, two arguments, and the dog was sick. You mean the opposite."]]
];
// later: what the speaker could say a week later, at a calm moment, if their story was the unhappy one
exports.later = {
  "You're wearing that sweater.": "For photos, could you wear the blue one? I'd love us all to look our best.",
  "Did you wrap this yourself?": "I care more about the gift than the paper. But I'd love to wrap together next year.",
  "There's more turkey.": "I worked hard on dinner and felt hurt when people filled up on chips. Could we hold the snacks next year?",
  "You remembered.": "It means a lot when you remember on the day. Could you set a reminder next year?",
  "Is that the last cookie?": "I baked those and only got one. Next time, could you save me a few?",
  "Nice tree.": "Honestly, the tree looked thirsty this year. Want help picking one next time?",
  "You're sitting there?": "I felt put out when my seat was taken. Next time I'll say I'm saving it. Okay?",
  "Look who's here.": "When you're an hour late, dinner goes cold and I feel unimportant. Could you text if you're running late?",
  "I'll just do it.": "I asked three times and felt ignored. Could you answer when I ask, even if it's 'in ten minutes'?",
  "You shouldn't have.": "The drum kit was generous, but it's too loud for our house. Could you check with us before big gifts?",
  "Another board game?": "I love games, but after two hours I'm done. Next time, can I bow out without anyone minding?",
  "You're up early.": "Early mornings are hard for me and the baby. Could you tiptoe until seven?",
  "Are you going to finish that?": "There wasn't enough to go round. Next time, could we all take a small first helping?",
  "So that's the plan.": "Three houses in one day wears me out. Could we do two this year?",
  "You got me socks.": "I love that you always think of me. Next year, could I pick something from a list?",
  "We should do this again.": "That day was rough for me. Can we talk about what would make next year easier?"
};
// fix: [what slipped out, what you really mean, the elf's patronizing version, a clear and kind one]
exports.fix = [
  ["Fine, I'll do everything myself.", "I'd like someone to set the table.", "Tables don't set themselves, do they?", "Could someone set the table? My hands are full."],
  ["Nice of you to show up.", "I was worried when you were late.", "Clocks are easy once you practise!", "I was worried about you. I'm glad you're here."],
  ["Whatever you want.", "I truly don't mind which movie we watch.", "You choose. I know it matters a lot to you, sweetie.", "I'm happy with either one. You pick!"],
  ["It's loud in here.", "I need ten quiet minutes. I'm not upset.", "Some of us learned to use our indoor voices.", "I need ten quiet minutes. Not upset, back soon!"],
  ["You're on your phone.", "I'd like to play a game with you.", "There's a whole real world out here, you know.", "Want to play a game with me when you're done?"],
  ["Did you even read my message?", "I need to know if you're bringing dessert.", "I'll type slowly so you can follow this time.", "Are you bringing dessert? I'm shopping at five."],
  ["Must be nice to relax.", "I need a break. I'd like you to take over.", "One day you'll understand what hard work is.", "I need a break. Could you take over for 20 minutes?"],
  ["Interesting gift.", "I don't know what it is, but I'm curious.", "Did you find this all by yourself? Clever you!", "I don't know what it is yet. Show me!"],
  ["Forget it.", "That hurt. I want to talk, but later.", "I'll wait until you can have a grown-up conversation.", "That stung. Can we talk about it after dinner?"],
  ["You should probably slow down.", "Icy roads scare me when you're driving.", "Ice is slippery, remember? We've been over this.", "Icy roads scare me. Would you go slower for me?"]
];
exports.tips = ["Say the reason out loud.", "Ask for one thing.", "Talk about you, not about them.", "Leave out “always”, “never” and “obviously”.", "If you're not upset, say so."];
