# Fractions: Working With Ratios Without Losing Time

## Introduction

Here is a calculation that comes up constantly in introductory economics:

$$\frac{11}{6} \times \frac{6}{11}$$

If you reach for a calculator you will get there eventually. $11 \div 6 = 1.833$,
$6 \div 11 = 0.545$, multiply the two, and out comes $0.999985$, which you then have to squint
at and decide is probably 1. Three operations, a rounding error, and nothing learned.

Or you notice that the second fraction is the first one upside down, and write 1.

I am not worried about whether you *can* do the arithmetic. Of course you can. What I care about
is what it costs you. You have a fixed amount of concentration to spend in an exam or a seminar,
and every scrap of it that goes on grinding through a division is a scrap you do not have left
for the question you were actually asked. A lot of students whose economics is perfectly sound
end up with marks that do not show it, and surprisingly often this is where it went.

There is a second reason, and it is particular to economics. In most of your subjects a fraction
is a quantity. Here it is almost always a **ratio between two things**, and it has a name: an
opportunity cost, a slope, a price ratio, a rate. Keep it as a fraction and the name stays
visible. Turn it into $1.8333\ldots$ and you have thrown away the meaning in exchange for a
decimal that does not even have the decency to terminate.

---

## Key Topics

1. Simplifying: cancelling common factors
2. Multiplying and dividing, and why reciprocals matter
3. Fractions in algebra
4. Where each of these shows up in your courses

The three parts build on each other, but each one stands alone. Go straight to whichever you
need — nobody is marking you on reading this in order.

---

<!--part:simplifying-->
<a id="simplifying"></a>

## 1. Simplifying

### The intuition

A fraction is a single number written as a division you have not got round to doing yet. And not
doing it is the useful bit, because while it is still written as a division you can see what the
number is made of.

$\frac{96}{72}$ and $\frac{4}{3}$ are the same number. But the second one you can think with. You
can compare it to something, multiply by it, say it out loud. Simplifying is not tidying up for
the marker's benefit — it is turning a number into something you can use.

### The technique

Before you calculate anything, go looking for factors that appear on the top *and* on the
bottom, and cancel them.

**Step 1:** Find a number that divides both the numerator and the denominator.

**Step 2:** Divide both by it.

**Step 3:** Repeat until nothing is left in common.

You do not have to spot the biggest common factor straight away. Pulling out a 2, then another 2,
then a 3 lands you in exactly the same place as spotting 24 immediately, and it is a lot less
stressful.

### Example 1: An opportunity cost

**Question:** A farm can produce 96 kilos of coffee or 72 kilos of tea in a season. What is the
opportunity cost of one kilo of tea?

**Setting up the problem:** Giving up all 72 kilos of tea buys you 96 kilos of coffee, so one
kilo of tea costs $\frac{96}{72}$ kilos of coffee. Now simplify.

**Step 1:** Both are even.

$$\frac{96}{72} = \frac{48}{36}$$

**Step 2:** Still both even.

$$\frac{48}{36} = \frac{24}{18}$$

**Step 3:** Both divide by 6.

$$\frac{24}{18} = \frac{4}{3}$$

Nothing divides both 4 and 3, so we are done. One kilo of tea costs $\frac{4}{3}$ kilos of
coffee — a third more than a kilo.

Here is what $\frac{4}{3}$ tells you that $1.333\ldots$ does not. The ratio is 4 to 3. So if the
next part of the question asks what three kilos of tea cost, you already know: 4 kilos of coffee.
No calculation, you just read it off.

<figure class="diagram">
<svg viewBox="0 0 420 312" role="img" aria-labelledby="ppf-t ppf-d">
  <title id="ppf-t">The farm&rsquo;s production possibility frontier</title>
  <desc id="ppf-d">A straight frontier running from 96 kilos of coffee on the vertical axis down
  to 72 kilos of tea on the horizontal axis. A step drawn on the line shows that moving 3 kilos
  along in tea means giving up 4 kilos of coffee, so the slope is minus four thirds.</desc>

  <g class="dg-step">
    <path d="M144 107 L214 107 L214 155 Z"/>
    <line x1="144" y1="107" x2="214" y2="107"/>
    <line x1="214" y1="107" x2="214" y2="155"/>
  </g>

  <g class="dg-axis">
    <line x1="60" y1="30" x2="60" y2="240"/>
    <line x1="60" y1="240" x2="390" y2="240"/>
  </g>

  <line class="dg-ppf" x1="60" y1="50" x2="340" y2="240"/>
  <circle class="dg-dot" cx="144" cy="107" r="4.5"/>
  <circle class="dg-dot" cx="214" cy="155" r="4.5"/>

  <g class="dg-label">
    <text x="52" y="54" text-anchor="end">96</text>
    <text x="340" y="262" text-anchor="middle">72</text>
    <text transform="rotate(-90 22 135)" x="22" y="135" text-anchor="middle" class="dg-dim">coffee (kg)</text>
    <text x="225" y="288" text-anchor="middle" class="dg-dim">tea (kg)</text>
    <text x="179" y="99" text-anchor="middle" class="dg-accent">+3 tea</text>
    <text x="224" y="137" class="dg-accent">&minus;4 coffee</text>
    <text x="104" y="203" class="dg-dim">slope = &minus;4/3</text>
  </g>
</svg>
<figcaption>Every step of 3 along costs 4 down. That ratio is the opportunity cost, and it is also the slope.</figcaption>
</figure>

### Example 2: The same farm, read the other way

**Question:** Same farm. What is the opportunity cost of one kilo of **coffee**, in tea?

**Setting up the problem:** All 96 kilos of coffee cost all 72 kilos of tea, so one kilo of
coffee costs $\frac{72}{96}$ kilos of tea.

**Step 1:** Both divide by 24.

$$\frac{72}{96} = \frac{3}{4}$$

One kilo of coffee costs $\frac{3}{4}$ of a kilo of tea.

Look at what just happened: $\frac{3}{4}$ is $\frac{4}{3}$ upside down. That is not a fluke, it
is always true, and it is the closest thing to free money this guide has to offer. Work out an
opportunity cost in one direction and you have the other one too, without touching it. It also
doubles as a check — if flipping your answer gives you something absurd, your first answer was
wrong.

### Common mistakes

**Cancelling across a plus sign.** If I could delete one habit from the world it would probably
be this one. It costs more marks than anything else here, and it is tempting precisely because it
looks like cancelling.

$$\frac{6+4}{2} = \frac{10}{2} = 5 \qquad \text{not} \qquad 6 + 2 = 8$$

You can only cancel things that are **multiplied**. Never things that are added. If the top is a
product you may cancel; if the top is a sum, hands off until you have dealt with the sum. When
you are not sure, test it with numbers small enough to check in your head, exactly as above — it
takes five seconds and it has never once let me down.

**Going to decimals too early.** $\frac{96}{72} = 1.33$ feels like progress, which is what makes
it dangerous. If the next step multiplies and the one after that divides, your rounding error
quietly compounds, and you end up with an answer that is wrong by a little — the hardest kind of
wrong to find. Stay in fractions as long as you possibly can. Convert at the very end, and only
if somebody asked you to.

---

<!--part:multiplying-and-dividing-->
<a id="multiplying-and-dividing"></a>

## 2. Multiplying and Dividing

### The intuition

Multiplying fractions is the easiest thing in this guide: tops times tops, bottoms times bottoms,
done. No common denominator. (That is for adding, and students bring it over here all the time.)

Dividing looks harder and is not. Dividing by $\frac{2}{5}$ is asking "how many two-fifths fit
into this?" Two and a half of them fit into every whole, so dividing by $\frac{2}{5}$ is the same
as multiplying by $\frac{5}{2}$ — that upside-down fraction is the **reciprocal**, and you are
going to meet it constantly.

### The technique

**To multiply:** cancel first, then multiply. Any factor on any top can go against any factor on
any bottom, including diagonally across the two fractions.

**To divide:** flip the second fraction and multiply.

The order genuinely matters for your sanity. Cancel first and the numbers stay small. Multiply
first and you get something like $\frac{12}{72}$, which you have to simplify anyway, now with
bigger numbers and more places to slip.

### Example 3: Cancel before you multiply

**Question:** Work out $\frac{4}{9} \times \frac{3}{8}$.

**Step 1:** Hunt for factors across the diagonal. The 3 on top and the 9 underneath share a 3, so
they become 1 and 3. The 4 on top and the 8 underneath share a 4, so they become 1 and 2.

$$\frac{4}{9} \times \frac{3}{8} \;\longrightarrow\; \frac{1}{3} \times \frac{1}{2}$$

**Step 2:** Multiply what is left.

$$\frac{1 \times 1}{3 \times 2} = \frac{1}{6}$$

Try it the other way for comparison: $\frac{4 \times 3}{9 \times 8} = \frac{12}{72}$, and now you
have to notice that 12 goes into both. Same answer. More work, more risk, no reward.

### Example 4: Reciprocals in comparative advantage

**Question:** In Mireland, one worker can make 12 bicycles **or** 4 scooters. In Portia, one
worker can make 20 bicycles **or** 10 scooters. Which country has a comparative advantage in
bicycles?

**Setting up the problem:** Comparative advantage is about what you give up, not how much you
make. So ignore the totals for a moment and work out what one bicycle costs in each country.

**Step 1:** In Mireland, 12 bicycles cost 4 scooters, so one bicycle costs
$\frac{4}{12} = \frac{1}{3}$ of a scooter.

**Step 2:** In Portia, 20 bicycles cost 10 scooters, so one bicycle costs
$\frac{10}{20} = \frac{1}{2}$ a scooter.

**Step 3:** Put them over a common denominator of 6 so you can actually compare them.

$$\frac{1}{3} = \frac{2}{6} \quad \text{versus} \quad \frac{1}{2} = \frac{3}{6}$$

$\frac{2}{6} < \frac{3}{6}$, so Mireland gives up less for a bicycle. **Mireland** has the
comparative advantage in bicycles.

Now, Portia makes more bicycles per worker *and* more scooters per worker. That is absolute
advantage in both goods, and it is a red herring — it does not change the answer and there are
still gains from trade. Check the other good if you want to see why: a scooter costs Mireland
$\frac{12}{4} = 3$ bicycles and Portia $\frac{20}{10} = 2$ bicycles, so Portia has the comparative
advantage in scooters. One good each, which is what the reciprocals were always going to force.

### Common mistakes

**Hunting for a common denominator when multiplying.** You need one for adding and subtracting.
Multiplication does not care, and looking for one wastes time you do not have.

**Multiplying the denominators when dividing.** $\frac{2}{3} \div \frac{1}{6}$ is not
$\frac{2}{18}$. Flip and multiply: $\frac{2}{3} \times \frac{6}{1} = 4$. And there is a free
check here — how many sixths fit into two-thirds? Four. Dividing by anything below 1 always makes
the number **bigger**, so if your answer shrank, you know before checking anything else.

---

<!--part:fractions-in-algebra-->
<a id="fractions-in-algebra"></a>

## 3. Fractions in Algebra

### The intuition

Nothing changes when letters turn up. $\frac{15N}{25}$ simplifies to $\frac{3N}{5}$ for precisely
the reason $\frac{15}{25}$ simplifies to $\frac{3}{5}$. The letters are standing in for numbers
you do not know yet; the rules have not moved.

The rule that matters most here is the one from Part 1: **you can only cancel factors, never
terms.** With numbers, arithmetic will catch you. With letters it will not, so you have to hold
onto this one deliberately.

### The technique

**To clear fractions out of an equation:** multiply *every term on both sides* by the common
denominator.

**To simplify an algebraic fraction:** factorise the top and the bottom first, so you can see
what is a factor and what is merely a term.

### Example 5: Clearing fractions

**Question:** A tutor divides her working week between preparation and teaching. She spends
$\frac{R}{4}$ hours preparing and $\frac{R}{6}$ hours teaching, and the two come to 15 hours.
How much is $R$?

**Setting up the problem:**

$$\frac{R}{4} + \frac{R}{6} = 15$$

**Step 1:** The common denominator is 12. Multiply every term by 12 — including the 15 on the
right, which is the bit everybody forgets.

$$12 \cdot \frac{R}{4} + 12 \cdot \frac{R}{6} = 12 \cdot 15$$

**Step 2:** Tidy each term.

$$3R + 2R = 180$$

**Step 3:** Solve.

$$5R = 180 \qquad \Rightarrow \qquad R = 36$$

**Step 4:** Put it back in and check. $\frac{36}{4} = 9$, $\frac{36}{6} = 6$, and $9 + 6 = 15$.
Ten seconds, and it catches nearly every arithmetic slip you are capable of making. Do it every
time.

### Example 6: A slope that should stay a fraction

**Question:** A consumer faces prices $p_x$ and $p_y$ with income $m$. What is the slope of the
budget line, and what is it telling you?

**Setting up the problem:** The budget constraint is

$$p_x x + p_y y = m$$

**Step 1:** Rearrange for $y$, so you can draw it.

$$y = \frac{m}{p_y} - \frac{p_x}{p_y}\,x$$

**Step 2:** The slope is whatever is multiplying $x$, so it is $-\frac{p_x}{p_y}$.

**Step 3:** Now read it. That slope is a ratio of two prices, and it is the rate at which the
market will let you swap $x$ for $y$. Say $p_x = 4$ and $p_y = 5$. The slope is $-\frac{4}{5}$,
and you can see immediately that five more units of $x$ will cost you four units of $y$. Write
$-0.8$ instead and that sentence is gone.

And notice income is nowhere in the slope. $m$ lives in the intercept $\frac{m}{p_y}$, which is
why a change in income slides the line without tilting it.

### Common mistakes

**Multiplying only some of the terms.** Multiply through by 12 and *everything* gets multiplied,
both sides, no exceptions. Half-multiplying is the single most common way a rearrangement that
you understood perfectly well goes wrong.

**Cancelling a term in a sum.** $\frac{x+3}{3}$ is **not** $x$. The 3 underneath divides the
*whole* top, so $\frac{x+3}{3} = \frac{x}{3} + 1$. Not sure? Put a number in. At $x = 6$ the
original is $\frac{9}{3} = 3$, and $x$ is 6, so that settles that.

**Losing a minus sign.** The minus in $-\frac{p_x}{p_y}$ belongs to the whole fraction and stays
attached when you multiply through by $p_y$. Slopes in economics are negative for a reason — they
mean there is a trade-off — so a lost sign usually leaves you with something economically
impossible. Which, annoyingly, is quite a convenient way to catch it.

---

<!--parts-end-->

## Useful Rules

**Simplifying**

$$\frac{ka}{kb} = \frac{a}{b} \qquad \text{but} \qquad \frac{a+k}{b+k} \neq \frac{a}{b}$$

**Multiplying**

$$\frac{a}{b} \times \frac{c}{d} = \frac{ac}{bd}$$

**Dividing**

$$\frac{a}{b} \div \frac{c}{d} = \frac{a}{b} \times \frac{d}{c} = \frac{ad}{bc}$$

**Reciprocals**

$$\frac{a}{b} \times \frac{b}{a} = 1$$

**Adding (common denominator needed)**

$$\frac{a}{b} + \frac{c}{d} = \frac{ad + cb}{bd}$$

**Clearing a denominator from an equation**

$$\frac{Q}{k} = c \qquad \Rightarrow \qquad Q = kc \quad \text{(multiply every term by } k\text{)}$$

**Opportunity cost from a movement**

$$\text{cost of one unit of } X = \frac{\text{amount of } Y \text{ given up}}{\text{amount of } X \text{ gained}}$$

---

## Key Takeaways

1. **Simplify before you calculate, not after.** Cancelling first keeps the numbers small, and
   small numbers are harder to get wrong.

   E.g., $\frac{4}{9} \times \frac{3}{8}$ cancels to $\frac{1}{6}$ in one move. Multiply first
   and you are staring at $\frac{12}{72}$, which is the same number and more work.

2. **A fraction in economics is usually a ratio with a name.** Leave it as a fraction and the
   name stays attached.

   E.g., $\frac{4}{3}$ says three kilos of tea cost four kilos of coffee. $1.333\ldots$ says
   nothing, goes on forever, and cannot be read aloud as a sentence about an economy.

3. **Opportunity costs in opposite directions are reciprocals.** A free second answer, and a free
   check on the first.

   E.g., if a kilo of tea costs $\frac{4}{3}$ kilos of coffee, a kilo of coffee costs
   $\frac{3}{4}$ of a kilo of tea. You never calculate the second one.

4. **You can cancel factors, never terms.** The most expensive mistake in this guide, and it
   looks exactly like a legitimate move.

   E.g., $\frac{6+4}{2} = 5$, not 8. And $\frac{x+3}{3} = \frac{x}{3} + 1$, not $x$. Where letters
   stop arithmetic from catching you, substitute a number and let it catch you instead.

5. **Multiply every term, on both sides.** Clearing denominators only works if nothing gets left
   behind.

   E.g., in $\frac{R}{4} + \frac{R}{6} = 15$, multiplying by 12 gives $3R + 2R = 180$. Forget the
   right-hand side and you get $R = 3$ rather than $R = 36$ — and $R = 3$ looks perfectly
   respectable, which is the problem.

6. **Dividing by anything below 1 makes it bigger.** The fastest plausibility check you own.

   E.g., $\frac{2}{3} \div \frac{1}{6} = 4$. If you got $\frac{2}{18}$ you multiplied instead of
   flipping, and the direction alone told you so.

---

## Where Will I Use This?

| Where | What it looks like |
|---|---|
| **ECON 201** | Growth rates, per-capita figures, index numbers, shares of GDP |
| **ECON 202** | Opportunity cost ratios, the slope of a PPF, comparative advantage, elasticity, the slope of a budget line |
| **ECON 281** | Interpreting an estimated coefficient as a rate of change |
| **ECON 310** | Marginal rates of substitution and transformation — both of them ratios |
| **Outside economics** | Unit prices in a supermarket, interest rates, scaling a recipe, splitting a bill |

The next three resources in this collection — opportunity cost, PPFs and comparative advantage —
all end in a ratio. This one sits underneath all three, which is why it goes first.
