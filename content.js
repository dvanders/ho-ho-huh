// All the words in the game. Edit freely, then restart the server.
// hear: [who the chat is with, what you texted (or null), their reply, four readings from warmest to coldest, a clearer reply]
exports.hear = [
  ["Aunt Carol", "Look at our tree!", "That's a lot of lights.", ["Wow, it's gorgeous!", "I counted. There are many.", "Isn't that a bit much?", "Show-off."], "I love how bright it is!"],
  ["Mom", "We'll be there at six!", "OK.", ["Perfect, see you then!", "Got it.", "I was hoping for earlier.", "I'm annoyed with you."], "Six is great. Can't wait!"],
  ["Your brother", "I'm cooking Christmas dinner this year.", "Do you need help?", ["I'd love to join in!", "Just checking.", "You can't manage it alone.", "You'll do it wrong."], "I'm free that day. Give me a job!"],
  ["Grandma", "Thank you for the sweater!", "You can return it.", ["I want you to have something you love.", "The receipt's in the box.", "You don't sound happy with it.", "I knew you'd complain."], "So glad you like it! If the size is off, the receipt's in the box."],
  ["Dad", "Crazy week at work. See you on the 25th.", "Are you still coming?", ["I can't wait to see you!", "I'm counting chairs.", "You often cancel.", "I'd rather you didn't."], "I'm counting chairs. Still coming? Hope so!"],
  ["Your sister", "I'm bringing dessert. I baked a cake!", "Oh, you made it yourself.", ["I'm impressed!", "I noticed it's homemade.", "I'm a little worried.", "You should have bought one."], "You baked? I can't wait to try it!"],
  ["Family chat", "Just woke up. Coming down now.", "Good morning. Finally.", ["Yay, now we can start!", "We've been up a while.", "We've all been waiting.", "You're so lazy."], "Morning! We saved you pancakes."],
  ["Your partner", "What do you want for Christmas?", "Don't get me anything.", ["Being with you is enough.", "I truly don't need a thing.", "Get me something. Surprise me.", "You always get it wrong."], "I mean it, no gift. Come for a walk with me instead."],
  ["Family chat", "Dinner was amazing. Thank you!", "Who's doing the dishes?", ["I'll wash if someone dries!", "Just making a plan.", "Not me again, please.", "None of you ever help."], "I'll wash. Can someone dry?"],
  ["Your cousin", "I made a Christmas playlist for tomorrow.", "Is it the same one as last year?", ["I loved that one!", "I honestly can't remember.", "We've heard it a lot.", "Please don't play it."], "Fun! Could we add a few new songs this year?"],
  ["Uncle Joe", "Heading home now. Thanks for having us!", "Leaving already?", ["I'll miss you!", "What time is it?", "You only just got here.", "You never make an effort."], "So glad you came. Get home safe!"],
  ["Mom", null, "We need to talk about Christmas.", ["I have a fun idea!", "We need to pick a time.", "I'm not happy with the plan.", "You're in trouble."], "Can we pick a time for Christmas dinner? Nothing bad!"]
];
// say: [sentence, [warm, plain, annoyed]]. Used both with feeling and deadpan.
exports.say = [
  ["You're wearing that sweater.", ["I love that sweater!", "I see you picked that one.", "Please go and change."]],
  ["Did you wrap this yourself?", ["It's beautiful!", "I'm wondering if the shop did it.", "It looks like a raccoon did it."]],
  ["There's more turkey.", ["Please, have seconds!", "This is information. Turkey exists.", "Nobody is eating what I cooked."]],
  ["You remembered.", ["I'm so touched.", "I wasn't sure you would.", "For once in your life."]],
  ["Is that the last cookie?", ["Go on, you have it!", "I'm counting the cookies.", "You ate them all."]],
  ["Nice tree.", ["Best tree ever!", "I confirm it is a tree.", "It's crooked and half dead."]],
  ["You're sitting there?", ["Yay, next to me!", "I'm working out the seating.", "That's my chair."]],
  ["Look who's here.", ["I'm so happy to see you!", "I'm telling the others.", "You're an hour late."]],
  ["I'll just do it.", ["Relax, I've got this!", "I happen to be closest.", "You're taking forever."]],
  ["It's what I asked for.", ["Exactly what I wanted!", "It matches the list.", "I asked for the other one."]],
  ["Another board game?", ["Yes! Deal me in!", "I'm checking the schedule.", "Please, no more."]],
  ["You're up early.", ["Lovely, have coffee with me!", "I looked at the clock.", "You woke the whole house."]],
  ["Are you going to finish that?", ["I can wrap it up for you!", "I'd like it if you don't want it.", "You took too much."]],
  ["So that's the plan.", ["I love this plan!", "I'm checking I understood.", "This plan is terrible."]],
  ["You got me socks.", ["I adore socks!", "I have identified the item.", "Socks. Again."]],
  ["We should do this again.", ["Best Christmas ever!", "Let's pick a date.", "Let's never do this again."]]
];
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
