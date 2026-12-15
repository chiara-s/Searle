# Fractions: Working With Ratios Without Losing Time

## Introduction

Here is a calculation that turns up constantly in introductory economics:

$$\frac{11}{6} \times \frac{6}{11}$$

You can get this right with a calculator. $11 \div 6 = 1.833$, $6 \div 11 = 0.545$, multiply
them, and you get $0.999985$, which you then have to decide whether to call $1$. That took three
operations, introduced a rounding error, and told you nothing.

Or you notice that the second fraction is the first one upside down, and write $1$.

This guide is not about whether you *can* do the arithmetic. I assume you can. It is about how
much of your attention the arithmetic costs you. In an exam, in a problem set, or in the middle
of a lecture, you have a fixed amount of concentration available, and every bit of it you spend
grinding through a division is not available for the thing the question is actually asking. The
students who look like they are good at economics are very often students who are not spending
any attention on this layer at all.

There is a second reason, more specific to economics. In most subjects a fraction is a
quantity. In economics a fraction is almost always a **ratio between two things**, and it
usually has a name: an opportunity cost, a slope, a price ratio, a rate. Leaving it as a
fraction keeps that meaning visible. Collapsing $\frac{11}{6}$ to $1.8\overline{3}$ throws the
meaning away and leaves you with a decimal that does not even terminate.

---

## Key Topics

1. Simplifying: cancelling common factors
2. Multiplying and dividing, and why reciprocals matter
3. Fractions in algebra
4. Where each of these shows up in your courses

The three parts build on each other, but each one stands alone. Go straight to the one you need.

---

<!--part:simplifying-->
<a id="simplifying"></a>

## 1. Simplifying

### The intuition

A fraction is a single number written as a division you have not carried out yet. The useful
thing about not carrying it out is that you can still see what the number is made of.

$\frac{96}{72}$ and $\frac{4}{3}$ are the same number. The second is easier to think with,
easier to compare against something else, and much easier to multiply by. Simplifying is not
tidying up for the marker's benefit — it is making the number usable.

### The technique

Before you calculate anything, look for factors that appear on the top and on the bottom, and
cancel them.

**Step 1:** Find a number that divides both the numerator and the denominator.

**Step 2:** Divide both by it.

**Step 3:** Repeat until nothing is left in common.

You do not have to find the largest common factor first. Taking out a 2, then another 2, then a
3 gets you to the same place as spotting 24 straight away.

### Example 1: An opportunity cost

**Question:** A farm can produce 96 kilos of coffee or 72 kilos of tea in a season. What is the
opportunity cost of one kilo of tea?

**Setting up the problem:** Giving up all 72 kilos of tea buys you 96 kilos of coffee, so one
kilo of tea costs $\frac{96}{72}$ kilos of coffee. Now simplify.

**Step 1:** Both are even.

$$\frac{96}{72} = \frac{48}{36}$$

**Step 2:** Both are still even.

$$\frac{48}{36} = \frac{24}{18}$$

**Step 3:** Both divide by 6.

$$\frac{24}{18} = \frac{4}{3}$$

Nothing divides both 4 and 3, so we are done. One kilo of tea costs $\frac{4}{3}$ kilos of
coffee — a third more than a kilo.

Notice what you now know that $1.333\ldots$ would not have told you: the ratio is 4 to 3. If the
question goes on to ask what three kilos of tea cost, the answer is 4 kilos of coffee, and you
can see it without calculating anything.

### Example 2: The same farm, read the other way

**Question:** Same farm. What is the opportunity cost of one kilo of **coffee**, in tea?

**Setting up the problem:** All 96 kilos of coffee cost all 72 kilos of tea, so one kilo of
coffee costs $\frac{72}{96}$ kilos of tea.

**Step 1:** Both divide by 24.

$$\frac{72}{96} = \frac{3}{4}$$

One kilo of coffee costs $\frac{3}{4}$ of a kilo of tea.

This is the reciprocal of Example 1, and that is not a coincidence — it is always true. Once you
have an opportunity cost in one direction you get the other direction for free, by flipping the
fraction. No recalculation, and it doubles as a check on your first answer.

### Common mistakes

**Cancelling across a plus sign.** This is the one that costs the most marks, and it is tempting
because it looks like cancelling.

$$\frac{6+4}{2} = \frac{10}{2} = 5 \qquad \text{not} \qquad 6 + 2 = 8$$

You can only cancel things that are **multiplied**, never things that are added. If you can
rewrite the top as a product, you can cancel; if the top is a sum, you cannot touch it until the
sum is dealt with. A quick way to catch yourself is to try it with small numbers you can check in
your head, exactly as above.

**Going to decimals too early.** $\frac{96}{72} = 1.33$ looks like progress. But if the next step
multiplies by something and the step after that divides, the rounding error grows at every
stage, and the final answer is slightly wrong in a way that is very hard to find afterwards. Stay
in fractions as long as you can, and convert at the very end if the question asks you to.

---

<!--part:multiplying-and-dividing-->
<a id="multiplying-and-dividing"></a>

## 2. Multiplying and Dividing

### The intuition

Multiplying two fractions is the easiest operation there is: multiply the tops, multiply the
bottoms. There is no common denominator to find — that is only needed for adding.

Dividing looks harder but is the same operation in disguise. Dividing by $\frac{2}{5}$ asks "how
many two-fifths fit into this?" Since two and a half of them fit into every whole, dividing by
$\frac{2}{5}$ is the same as multiplying by $\frac{5}{2}$.

- The **reciprocal** of a fraction is that fraction turned upside down.
- Dividing by a number is the same as multiplying by its reciprocal.
- Any number multiplied by its own reciprocal gives 1.

### The technique

**To multiply:** cancel first, then multiply. Any factor on any top can be cancelled against any
factor on any bottom, including diagonally across the two fractions.

**To divide:** flip the second fraction and multiply.

The order matters for your sanity. Cancelling first keeps the numbers small; multiplying first
produces something like $\frac{12}{72}$, which you then have to simplify anyway, with bigger
numbers and more chances to slip.

### Example 3: Cancel before you multiply

**Question:** Work out $\frac{4}{9} \times \frac{3}{8}$.

**Step 1:** Look for factors to cancel diagonally. The 3 on the top and the 9 on the bottom share
a factor of 3, becoming 1 and 3. The 4 on the top and the 8 on the bottom share a factor of 4,
becoming 1 and 2.

$$\frac{4}{9} \times \frac{3}{8} \;\longrightarrow\; \frac{1}{3} \times \frac{1}{2}$$

**Step 2:** Multiply what is left.

$$\frac{1 \times 1}{3 \times 2} = \frac{1}{6}$$

Compare that with multiplying first: $\frac{4 \times 3}{9 \times 8} = \frac{12}{72}$, and now you
still have to notice that 12 divides both. Same answer, more work, more risk.

### Example 4: Reciprocals in comparative advantage

**Question:** In Mireland, one worker can make 12 bicycles **or** 4 scooters. In Portia, one
worker can make 20 bicycles **or** 10 scooters. Which country has a comparative advantage in
bicycles?

**Setting up the problem:** Comparative advantage is about what each country gives up, not about
how much it makes. So we need the opportunity cost of one bicycle in each country.

**Step 1:** In Mireland, 12 bicycles cost 4 scooters, so one bicycle costs
$\frac{4}{12} = \frac{1}{3}$ of a scooter.

**Step 2:** In Portia, 20 bicycles cost 10 scooters, so one bicycle costs
$\frac{10}{20} = \frac{1}{2}$ a scooter.

**Step 3:** Compare them over a common denominator of 6.

$$\frac{1}{3} = \frac{2}{6} \quad \text{versus} \quad \frac{1}{2} = \frac{3}{6}$$

Since $\frac{2}{6} < \frac{3}{6}$, Mireland gives up less to make a bicycle, so **Mireland** has
the comparative advantage in bicycles.

Portia makes more bicycles per worker, and more scooters per worker. That is absolute advantage
in both goods, and it is a distraction — Mireland still has the comparative advantage in
bicycles, and there are still gains from trade. Cross-check with the other good: a scooter costs
Mireland $\frac{12}{4} = 3$ bicycles and Portia $\frac{20}{10} = 2$ bicycles, so Portia has the
comparative advantage in scooters, exactly as the reciprocals require.

### Common mistakes

**Looking for a common denominator when multiplying.** You need one for adding and subtracting.
Multiplication does not care.

**Multiplying the denominators when dividing.** $\frac{2}{3} \div \frac{1}{6}$ is not
$\frac{2}{18}$. Flip and multiply: $\frac{2}{3} \times \frac{6}{1} = 4$. The sanity check is to
ask how many sixths fit into two-thirds — four. Dividing by a number below 1 always makes things
**bigger**, so if your answer shrank, something went wrong.

---

<!--part:fractions-in-algebra-->
<a id="fractions-in-algebra"></a>

## 3. Fractions in Algebra

### The intuition

Nothing changes when letters appear. $\frac{15N}{25}$ simplifies to $\frac{3N}{5}$ for exactly
the reason $\frac{15}{25}$ simplifies to $\frac{3}{5}$. The rules you have just used are the same
rules; the letters stand in for numbers you do not know yet.

The one rule that matters more here than anywhere else is the one from Part 1: **you can only
cancel factors, never terms.** With numbers you could check yourself against arithmetic. With
letters you cannot, so the rule has to be held onto deliberately.

### The technique

**To clear fractions from an equation:** multiply *every term on both sides* by the common
denominator.

**To simplify an algebraic fraction:** factorise the top and the bottom first, so you can see
what is a factor and what is only a term.

### Example 5: Clearing fractions

**Question:** A tutor divides her working week between preparation and teaching. She spends
$\frac{R}{4}$ hours preparing and $\frac{R}{6}$ hours teaching, and the two together come to 15
hours. How much is $R$?

**Setting up the problem:**

$$\frac{R}{4} + \frac{R}{6} = 15$$

**Step 1:** The common denominator is 12. Multiply every term by 12 — including the 15 on the
right, which is the step people forget.

$$12 \cdot \frac{R}{4} + 12 \cdot \frac{R}{6} = 12 \cdot 15$$

**Step 2:** Simplify each term.

$$3R + 2R = 180$$

**Step 3:** Solve.

$$5R = 180 \qquad \Rightarrow \qquad R = 36$$

**Step 4:** Check by substituting back. $\frac{36}{4} = 9$ and $\frac{36}{6} = 6$, and
$9 + 6 = 15$. That check takes ten seconds and catches most arithmetic slips, so it is worth
doing every time.

### Example 6: A slope that should stay a fraction

**Question:** A consumer faces prices $p_x$ and $p_y$ with income $m$. What is the slope of the
budget line, and what does it mean?

**Setting up the problem:** The budget constraint is

$$p_x x + p_y y = m$$

**Step 1:** Solve for $y$ so that it can be drawn.

$$y = \frac{m}{p_y} - \frac{p_x}{p_y}\,x$$

**Step 2:** Read off the slope: it is the coefficient on $x$, so $-\frac{p_x}{p_y}$.

**Step 3:** Interpret it. The slope is a ratio of two prices, and it is the rate at which the
market lets you swap $x$ for $y$. If $p_x = 4$ and $p_y = 5$, the slope is $-\frac{4}{5}$, and you
can read straight off it that five more units of $x$ cost you four units of $y$. Evaluating it as
$-0.8$ loses exactly that.

Notice also that income does not appear in the slope at all. $m$ sits in the intercept
$\frac{m}{p_y}$, so a change in income shifts the line without tilting it.

### Common mistakes

**Multiplying only some of the terms.** If you multiply through by 12, every single term gets
multiplied, on both sides. Half-multiplying is the single most common way an otherwise correct
rearrangement goes wrong.

**Cancelling a term in a sum.** $\frac{x+3}{3}$ is **not** $x$. The 3 on the bottom divides the
*whole* top, so $\frac{x+3}{3} = \frac{x}{3} + 1$. If you are ever unsure, put a number in: at
$x = 6$ the original is $\frac{9}{3} = 3$, and $x = 6$ is not 3.

**Losing a minus sign.** $-\frac{p_x}{p_y}$ has the minus attached to the whole fraction, and it
stays attached when you multiply through by $p_y$. Negative slopes in economics are negative for
a reason — they mean a trade-off — so a lost sign usually produces an answer that is
economically impossible, which is a useful thing to check for.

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

1. **Simplify before you calculate, not after.** Cancelling first keeps the numbers small and
   reduces the number of places you can slip.

   E.g., $\frac{4}{9} \times \frac{3}{8}$ cancels down to $\frac{1}{6}$ in one step. Multiplying
   first gives $\frac{12}{72}$, which is the same number but still needs factorising, with larger
   numbers to factorise.

2. **A fraction in economics is usually a ratio with a name.** Keeping it as a fraction keeps the
   name visible.

   E.g., $\frac{4}{3}$ says that three kilos of tea cost four kilos of coffee. $1.333\ldots$ says
   nothing, does not terminate, and cannot be read aloud as an economic statement.

3. **Opportunity costs in opposite directions are reciprocals.** This is a free second answer and
   a free check.

   E.g., if one kilo of tea costs $\frac{4}{3}$ kilos of coffee, then one kilo of coffee costs
   $\frac{3}{4}$ of a kilo of tea. You never have to compute the second one.

4. **You can cancel factors, never terms.** This is the single most expensive mistake in the
   guide, and it looks exactly like a legitimate move.

   E.g., $\frac{6+4}{2} = 5$, not 8. And $\frac{x+3}{3} = \frac{x}{3} + 1$, not $x$. When letters
   are involved and arithmetic cannot save you, substitute a number and check.

5. **Multiply every term, on both sides.** Clearing denominators only works if nothing is left
   behind.

   E.g., in $\frac{R}{4} + \frac{R}{6} = 15$, multiplying through by 12 gives $3R + 2R = 180$.
   Forget the right-hand side and you get $R = 3$ instead of $R = 36$ — a wrong answer that looks
   perfectly reasonable.

6. **Dividing by a number below 1 makes things bigger.** Useful as an instant plausibility check.

   E.g., $\frac{2}{3} \div \frac{1}{6} = 4$. If you got $\frac{2}{18}$, you multiplied instead of
   flipping, and the direction of the change tells you so before you check anything else.

---

## Where Will I Use This?

| Where | What it looks like |
|---|---|
| **ECON 201** | Growth rates, per-capita figures, index numbers, shares of GDP |
| **ECON 202** | Opportunity cost ratios, the slope of a PPF, comparative advantage, elasticity, the slope of a budget line |
| **ECON 281** | Interpreting an estimated coefficient as a rate of change |
| **ECON 310** | Marginal rates of substitution and transformation — both of which are ratios |
| **Outside economics** | Unit prices in a supermarket, interest rates, scaling a recipe, splitting a bill |

The three resources that come next in this collection — opportunity cost, PPFs and comparative
advantage — all end in a ratio. This one sits underneath all three, which is why it comes first.
