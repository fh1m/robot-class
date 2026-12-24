![Robot class: a striped gate opening for a small blue car](docs/img/banner.png)

# Robot class

Five robotics lessons for ages 10 to 15, on one web page. **[Open it](https://fh1m.me/robot-class/)**.

There's only one rule. **You have to guess first.** The buttons don't work until you've said what you think will happen. That's one `if` statement, and it's the whole teaching method.

![Lesson four: a gate, a car, a slider and a button that unplugs the gate's power](docs/img/page.jpg)

## The five lessons

| | The one idea | What you can break |
|---|---|---|
| 1. Power | Electricity goes round in a loop | Swap the resistor for plain wire. *Pop.* |
| 2. In and out | Something comes in, it decides, something goes out | Change AND to OR |
| 3. Sensing | A sensor gives you a number, and somebody chose which number means stop | Choose a silly number |
| 4. Moving | Being told where to go isn't the same as being strong enough | Unplug the power and shout at it |
| 5. Finding what's wrong | Change one thing, look, then change the next | Three mistakes are in there already |

The fifth is my favourite. It won't let you change two things at once. Everybody tries.

Each lesson ends with an exam, which is one question you answer out loud to somebody younger. *Explain power flow in one sentence for a 10-year-old.* If they get it, you've got it. If you hear yourself say "well, it's complicated", you've found the bit you don't know.

## If you're teaching

There's a parts list and a timed plan for every lesson, for a room full of people, for one person alone, and for homework. All the words are in [`lessons.js`](lessons.js), in plain English, so you can change them without knowing how the rest works. There's nothing to install:

```bash
python3 -m http.server        # then open http://localhost:8000
```

It collects nothing, stores nothing and has no accounts. It's a page.

## Where it came from

I taught a class or two at The Tech Academy, then life got busy. In July 2026 I wrote the course down as a small app, with points and badges and streaks ([`first-version/`](first-version)).

It had a "logic simulator". You chose a sensor, a rule and an output, pressed Run, and it printed a sentence asking you to predict what would happen. Then nothing happened. **I'd written a lesson about guessing first and forgotten to put in anything to guess about.** So in December the points came out, and a coding agent (Claude) rebuilt the page round five things you can break. The lessons and the exam questions are still the ones I wrote.

I haven't tried this version on a room of ten-year-olds. If you do, I'd love to know what they broke that I hadn't thought of.

## Licence

[MIT](LICENSE). Take it and teach it. By [Fahim Faisal](https://fh1m.me), Dhaka.
