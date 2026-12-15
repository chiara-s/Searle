# Fractions

**About 12 minutes.** For ECON 201 and ECON 202. No prerequisites.

---

## Why should you care?

Here is a calculation that turns up constantly in introductory economics:

$$\frac{8}{3} \times \frac{3}{8}$$

You can get this right with a calculator. $8 \div 3 = 2.667$, $3 \div 8 = 0.375$, multiply
them, and you get $1.000125$, which you then have to decide whether to call $1$. That took
three operations, introduced a rounding error, and told you nothing.

Or you notice that the second fraction is the first one upside down, and write $1$.

This guide is not about whether you *can* do the arithmetic. I assume you can. It is about
how much of your attention the arithmetic costs you. In an exam, in a problem set, or in
the middle of a lecture, you have a fixed amount of concentration available. Every bit of
it you spend on grinding through a division is not available for the thing the question is
actually asking — what the number *means*. Students who look like they are good at
economics are very often students who are not spending any attention on this layer at all.

There is a second reason, which is more specific to economics. In most of your other
subjects a fraction is a quantity. In economics a fraction is almost always a **ratio
between two things**, and it usually has a name: an opportunity cost, a slope, a price
ratio, a rate. Leaving it as a fraction keeps that meaning visible. Collapsing it to
$2.6\overline{6}$ throws the meaning away and gives you a decimal that doesn't terminate.

Three parts below. They build on each other, but you can go straight to the one you need.

---

<a id="simplifying"></a>

## Part 1 — Simplifying

### The intuition

A fraction is a single number written as a division you haven't carried out yet. The useful
thing about not carrying it out is that you can still see what it is made of.

$\frac{84}{36}$ and $\frac{7}{3}$ are the same number. The second one is easier to think
with, easier to compare to something else, and much easier to multiply by. Simplifying is
not tidying up for the marker's benefit — it is making the number usable.

### The technique

Before you calculate anything, look for factors that appear on the top and on the bottom,
and cancel them.

1. Find a number that divides both the numerator and the denominator.
2. Divide both by it.
3. Repeat until nothing is left in common.

You do not have to find the largest common factor on the first go. Taking out a 2, then
another 2, then a 3 gets you to the same place as spotting 12 immediately.

### Let's work through an example

A country can produce 84 units of food or 36 units of clothing. What is the opportunity
cost of one unit of clothing?

Giving up all 36 units of clothing buys you 84 units of food, so one unit of clothing costs

$$\frac{84}{36} \text{ units of food.}$$

Now simplify. Both are even:

$$\frac{84}{36} = \frac{42}{18}$$

Both still even:

$$\frac{42}{18} = \frac{21}{9}$$

Both divisible by 3:

$$\frac{21}{9} = \frac{7}{3}$$

Nothing divides both 7 and 9, so we are done. One unit of clothing costs $\frac{7}{3}$
units of food — a bit more than two.

Notice what you now know that you would not have known from $2.333\ldots$: the ratio is
7 to 3. If the question goes on to ask what three units of clothing cost, the answer is 7
units of food, and you can see it without calculating.

### Common mistakes

**Cancelling across a plus sign.** This is the one that costs the most marks, and it is
tempting because it looks like cancelling.

$$\frac{6+4}{2} = \frac{10}{2} = 5 \qquad \text{not} \qquad 6 + 2 = 8$$

You can only cancel things that are **multiplied**, never things that are added. If you can
rewrite the top as a product, you can cancel; if the top is a sum, you cannot touch it until
you have dealt with the sum. A quick way to catch yourself: try it with small numbers you
can check in your head, as above.

**Going to decimals too early.** $\frac{84}{36} = 2.33$ looks like progress. But if the next
step multiplies by something and the step after that divides, your rounding error grows at
every stage, and the final answer is slightly wrong in a way that is very hard to find
afterwards. Stay in fractions for as long as you can, and convert at the very end if the
question asks for a decimal.

---

<a id="multiplying-and-dividing"></a>

## Part 2 — Multiplying and dividing

### The intuition

Multiplying two fractions is the easiest operation there is: multiply the tops, multiply the
bottoms. There is no common denominator to find — that is only for adding.

Dividing looks harder but is the same operation in disguise. Dividing by $\frac{3}{4}$ asks
"how many three-quarters fit into this?" Since four of them fit into every whole, dividing
by $\frac{3}{4}$ is the same as multiplying by $\frac{4}{3}$. That upside-down fraction is
called the **reciprocal**, and in economics you will meet it constantly: if the opportunity
cost of a coat in terms of food is $\frac{7}{3}$, the opportunity cost of food in terms of
coats is $\frac{3}{7}$. Same trade-off, read the other way round.

### The technique

**To multiply:** cancel first, then multiply. Any factor on any top can be cancelled against
any factor on any bottom, including diagonally across the two fractions.

**To divide:** flip the second fraction and multiply.

The order matters for your sanity. Cancelling first keeps the numbers small; multiplying
first produces something like $\frac{24}{72}$, which you then have to simplify anyway, with
larger numbers and more opportunities to slip.

### Let's work through an example

$$\frac{3}{4} \times \frac{8}{9}$$

Cancel before multiplying. The 3 on the top and the 9 on the bottom share a factor of 3, so
they become 1 and 3. The 8 on the top and the 4 on the bottom share a factor of 4, so they
become 2 and 1:

$$\frac{3}{4} \times \frac{8}{9}
\;\longrightarrow\; \frac{1}{1} \times \frac{2}{3}
\;=\; \frac{2}{3}$$

Compare that with multiplying first: $\frac{3 \times 8}{4 \times 9} = \frac{24}{36}$, and
now you still have to notice that 12 divides both. Same answer, more work, more risk.

And the one from the top of the guide:

$$\frac{8}{3} \times \frac{3}{8} = 1$$

because the 8s cancel and the 3s cancel. Any number multiplied by its reciprocal is 1. Once
you see this, you will start spotting it in comparative advantage questions, where it is
usually the point of the question rather than an accident.

### Common mistakes

**Looking for a common denominator when multiplying.** You need one for adding and
subtracting. Multiplication doesn't care.

**Multiplying the denominators when dividing.** $\frac{1}{2} \div \frac{1}{4}$ is not
$\frac{1}{8}$. Flip and multiply: $\frac{1}{2} \times \frac{4}{1} = 2$. Sanity check: how
many quarters fit into a half? Two. If dividing made your number smaller when you divided
by something less than one, you have gone wrong — dividing by a number below 1 always makes
things **bigger**.

---

<a id="fractions-in-algebra"></a>

## Part 3 — Fractions in algebra

### The intuition

Nothing changes when letters appear. $\frac{2Q}{6}$ simplifies to $\frac{Q}{3}$ for exactly
the reason $\frac{2}{6}$ simplifies to $\frac{1}{3}$. The rules you have just used are the
same rules; the letters are only standing in for numbers you don't know yet.

The one rule that matters more here than anywhere else is the one from Part 1: **you can
only cancel factors, never terms.** With numbers you could check yourself against arithmetic.
With letters you cannot, so the rule has to be held onto deliberately.

### The technique

**To get rid of fractions in an equation:** multiply *every term on both sides* by the common
denominator.

**To simplify an algebraic fraction:** factorise the top and the bottom first, so that you
can see what is a factor and what is only a term.

### Let's work through an example

A firm's output is split between two plants. The first produces $\frac{Q}{3}$ and the second
$\frac{Q}{6}$, and together they produce 12 units. How much is $Q$?

$$\frac{Q}{3} + \frac{Q}{6} = 12$$

The common denominator is 6. Multiply every term by 6 — including the 12 on the right, which
is the step people forget:

$$6 \cdot \frac{Q}{3} + 6 \cdot \frac{Q}{6} = 6 \cdot 12$$

$$2Q + Q = 72$$

$$3Q = 72 \qquad \Rightarrow \qquad Q = 24$$

Check it: $\frac{24}{3} = 8$ and $\frac{24}{6} = 4$, and $8 + 4 = 12$. Substituting your
answer back in takes ten seconds and catches most arithmetic slips.

Here is where this shows up with economics attached. A budget constraint says

$$p_x x + p_y y = m$$

Solve for $y$ to draw it:

$$y = \frac{m}{p_y} - \frac{p_x}{p_y}\,x$$

The slope is $-\frac{p_x}{p_y}$ — a ratio of two prices. That fraction is the rate at which
the market lets you swap $x$ for $y$, which is exactly the kind of fraction you should leave
alone rather than evaluate. If $p_x = 2$ and $p_y = 3$, the slope is $-\frac{2}{3}$, and you
can read straight off it that three more units of $x$ cost you two units of $y$.

### Common mistakes

**Multiplying only some of the terms.** If you multiply through by 6, every single term gets
multiplied, on both sides. Half-multiplying is the single most common way an otherwise
correct rearrangement goes wrong.

**Cancelling a term in a sum.** $\frac{x+2}{2}$ is **not** $x$. The 2 on the bottom divides
the *whole* top, so $\frac{x+2}{2} = \frac{x}{2} + 1$. If you are ever unsure, put a number
in: at $x = 4$, the original is $\frac{6}{2} = 3$, and $x = 4$ is not 3.

**Losing a minus sign.** $-\frac{p_x}{p_y}$ has the minus attached to the whole fraction.
When you multiply through by $p_y$, it stays attached. Negative slopes in economics are
negative for a reason — they mean a trade-off — so a lost sign usually produces an answer
that is economically impossible, which is a useful thing to check for.

---

## Where will I use this?

| Where | What it looks like |
|---|---|
| **ECON 201** | Growth rates, per-capita figures, index numbers, shares of GDP |
| **ECON 202** | Opportunity cost ratios, the slope of a PPF, comparative advantage, elasticity, the slope of a budget line |
| **ECON 281** | Interpreting an estimated coefficient as a rate of change |
| **ECON 310** | Marginal rates of substitution and transformation — both of which are ratios |
| **Outside economics** | Unit prices in a supermarket, interest rates, scaling a recipe, splitting a bill |

The three resources that come next in this collection — opportunity cost, PPFs and
comparative advantage — all end in a ratio. This one sits underneath all three, which is why
it comes first.

---

## Your turn

Work through the practice questions, then check the solutions. Every question is worked in
full, including the easy ones, because the method matters more than the answer.

If you would rather be asked questions one at a time and get help that responds to the
particular mistake you made, use the Socratic quiz instead.
