# Percentages: Fast in Your Head, and Right in the Detail

## Introduction

Percentages are the most-used arithmetic in economics and the least-taught, on the assumption
that everybody got them at fourteen. Two things follow from that assumption, and both are
expensive.

The first is speed. A percentage you can do in your head costs you nothing; one you have to work
out on paper costs you a minute and most of your attention, in the middle of a question that was
about something else entirely.

The second is more serious. There is a specific confusion — between a change *of* a percentage
and a change *in* percentage points — that is wrong in a way nobody notices, because both
answers are numbers and both sound plausible. It turns up in news reports, policy documents and
exam answers, and it is the single most consequential piece of arithmetic in this whole
collection.

So: part 1 makes you quick, part 2 makes you right about changes, and part 3 is the one that
matters.

---

## Key Topics

1. Doing them in your head
2. Percentage changes, forwards and backwards
3. Per cent versus percentage points

If you are already fast, start at part 2. If you are confident about changes, go straight to
part 3 — being confident is not the same as being right here, and part 3 is where that shows.

---

<!--part:in-your-head-->
<a id="in-your-head"></a>

## 1. Doing Them In Your Head

### The intuition

"Per cent" means *per hundred*. So 15% of something is 15 hundredths of it, and a percentage is
just a fraction with the denominator agreed in advance.

That makes the arithmetic easier than it looks, because you only ever need three building
blocks: **10%**, **5%** and **1%**. Everything else is those added together.

- **10%** — move the decimal point one place left.
- **5%** — half of 10%.
- **1%** — move the decimal point two places left.

### The technique

**Step 1:** Find 10% by moving the decimal point.

**Step 2:** Build the percentage you want out of 10%, 5% and 1%.

**Step 3:** Add them up.

### Example 1: A discount

**Question:** A jacket costs £60 and is reduced by 15%. How much comes off?

**Setting up the problem:** 15% is 10% plus 5%, and 5% is half of 10%.

**Step 1:** 10% of 60 is **6**.

**Step 2:** 5% is half of that, so **3**.

**Step 3:** $6 + 3 = 9$.

**£9 comes off**, and the jacket costs £51.

No working out, no calculator, about two seconds. And notice what you can now do for free: 20%
is $6 + 6 = 12$; 25% is $6+6+3 = 15$; 30% is 18.

### Example 2: An awkward-looking one

**Question:** What is 17.5% of £240?

**Setting up the problem:** 17.5% looks unfriendly. It is 10% + 5% + 2.5%, and each of those is
half the one before.

**Step 1:** 10% of 240 is **24**.

**Step 2:** 5% is half of that: **12**. And 2.5% is half again: **6**.

**Step 3:** $24 + 12 + 6 = 42$.

**£42.**

The halving chain is the whole trick, and it handles far more than it looks. 7.5% is
$10\% - 2.5\%$. 12.5% is $10\% + 2.5\%$. And for the ones that do not halve neatly, 1% picks up
the remainder: 23% is $10\% + 10\% + 1\% + 1\% + 1\%$.

### Common mistakes

**Reaching for the calculator before trying.** Not a maths error, a habit. Try the halving chain
first; you will be right most of the time and faster every time.

**Losing the decimal point.** 10% of 240 is 24, not 2.4. If you are unsure, sanity-check the
size: a tenth of something should look like about a tenth of it.

---

<!--part:percentage-changes-->
<a id="percentage-changes"></a>

## 2. Percentage Changes, Forwards And Backwards

### The intuition

A percentage change always answers: *how big is the change, compared with what we started from?*

$$\text{percentage change} = \frac{\text{change}}{\text{original}} \times 100$$

The word doing the work is **original**. Divide by the new number instead and you get a
different answer that looks every bit as reasonable, which is what makes this worth being
careful about.

### The technique

**Going forwards:** to increase by 20%, multiply by 1.2. To decrease by 20%, multiply by 0.8.

**Going backwards:** if a price has *already* been reduced by 20%, the price you see is 0.8 of
the original. So divide by 0.8 — do **not** add 20% back on.

**Several changes in a row:** multiply the factors together. Never add the percentages.

### Example 3: A straightforward change

**Question:** A café's weekly takings rise from £480 to £600. What is the percentage increase?

**Step 1:** The change is $600 - 480 = 120$.

**Step 2:** Divide by the **original**, not the new figure:

$$\frac{120}{480} = \frac{1}{4}$$

**Step 3:** $\frac{1}{4} = 25\%$. **A 25% increase.**

Dividing by 600 instead would have given 20%, which is a perfectly plausible number and the
wrong one. Ask yourself every time: *compared with what?*

### Example 4: Backwards, and why adding it back fails

**Question:** A coat is in a sale at 20% off, marked £96. What was the original price?

**Setting up the problem:** £96 is not the original minus 20% of £96. It is 80% of the original.

**Step 1:** Write what you know: $0.8 \times \text{original} = 96$.

**Step 2:** Divide:

$$\text{original} = \frac{96}{0.8} = 120$$

**Step 3:** **£120.** Check it: 20% of 120 is 24, and $120 - 24 = 96$. ✓

The tempting route is to add 20% of £96, which is £19.20, giving £115.20. That is wrong, and it
is wrong for a reason worth understanding: 20% of the *sale* price is a smaller amount than 20%
of the *original*, because the sale price is smaller. The percentage is always of something, and
here it was of the bigger number.

### Common mistakes

**Dividing by the new value.** The base is where you started. Say "compared with what?" out loud
before dividing.

**Adding a percentage back to undo it.** Up 20% then down 20% does not return you to where you
began — more on that in the key takeaways. To undo, divide by the factor.

**Adding successive percentages.** A 10% rise followed by a 10% rise is not 20%. It is
$1.1 \times 1.1 = 1.21$, so 21%. The second rise applies to a bigger number.

---

<!--part:points-versus-per-cent-->
<a id="points-versus-per-cent"></a>

## 3. Per Cent Versus Percentage Points

### The intuition

This is the one. When the thing you are measuring *is itself a percentage*, there are two
completely different ways to describe a change in it, and they give different numbers.

Unemployment goes from 5% to 6%.

- The **difference** is 1 **percentage point**. Subtract one from the other.
- The **relative change** is 20 **per cent**, because 1 is a fifth of the 5 you started from.

Both are correct. They answer different questions. And the trouble is that "unemployment rose by
20%" and "unemployment rose by 1%" are both things people say, and only one of them is right for
what they usually mean.

- A **percentage point** is the gap between two percentages. 5% to 6% is one point.
- A **per cent** change is relative to where you started. 5% to 6% is a 20% rise.

### The technique

**Step 1:** Ask whether the quantity is itself a percentage. If it is, the distinction applies.

**Step 2:** For points, subtract. For per cent, divide the change by the original.

**Step 3:** Say which one you mean. Out loud, in the answer, every time.

### Example 5: Two right answers

**Question:** A country's inflation rate rises from 2% to 3%. By how much has it risen?

**Step 1:** Inflation is a percentage, so both measures apply.

**Step 2:** Points: $3 - 2 = 1$ percentage point.

**Step 3:** Per cent: $\frac{1}{2} = 50\%$, so inflation is 50% higher than it was.

**Both are true.** "Inflation rose one percentage point" and "inflation rose by half" describe
the same event. Writing "inflation rose by 1%" is the dangerous one, because a reader will
reasonably take it to mean the relative change, which was fifty times larger.

### Example 6: Where it costs money

**Question:** A mortgage rate goes from 4% to 5%. The borrower owes £200,000. What changes?

**Step 1:** The rate rose by **1 percentage point** — and by **25 per cent** relative to 4%.

**Step 2:** Interest at 4%: $0.04 \times 200{,}000 = £8{,}000$ a year.

**Step 3:** Interest at 5%: $0.05 \times 200{,}000 = £10{,}000$ a year.

The bill rose from £8,000 to £10,000 — up **£2,000, which is 25%**. The payment tracks the
*relative* change, not the one-point gap, and that is why "rates only went up one per cent"
undersells what happened to this household by a factor of twenty-five.

### Common mistakes

**Saying "per cent" when you mean "percentage points".** The commonest version of this error,
and it almost always understates the change — which is why it turns up so often in arguments
where someone would prefer the change to look small.

**Assuming the two are interchangeable when the number is small.** The gap is *widest* when the
starting percentage is small. From 1% to 2% is one point and a doubling.

**Forgetting to check whether the quantity is a percentage at all.** If takings rise from £480 to
£600, there are no percentage points involved. The distinction only exists when the thing itself
is measured in per cent.

---

<!--parts-end-->

## Useful Rules

**Finding a percentage**

$$10\% = \text{move the point one place} \qquad 5\% = \text{half of } 10\% \qquad 1\% = \text{two places}$$

**Percentage change**

$$\frac{\text{new} - \text{original}}{\text{original}} \times 100$$

**Going forwards**

$$\text{up } p\% : \times \left(1 + \tfrac{p}{100}\right) \qquad \text{down } p\% : \times \left(1 - \tfrac{p}{100}\right)$$

**Going backwards**

$$\text{original} = \frac{\text{what you see}}{\text{the factor that was applied}}$$

**Several changes**

$$\text{multiply the factors; never add the percentages}$$

**Points versus per cent**

| | What it is | 5% → 6% |
|---|---|---|
| Percentage points | the difference | 1 point |
| Per cent | the relative change | 20% |

---

## Key Takeaways

1. **Build percentages from 10%, 5% and 1%.** Nearly everything is those added together, and the
   halving chain handles the awkward ones.

   E.g., 17.5% of 240 is $24 + 12 + 6 = 42$. No calculator, no paper.

2. **A percentage change is always relative to where you started.** Divide by the original.

   E.g., 480 to 600 is a 25% rise, not 20%. Dividing by the new number is the commonest slip here
   and produces a number that looks fine.

3. **To undo a percentage, divide — do not add it back.** The percentage was of the larger
   number.

   E.g., 20% off gives £96, so the original was $\frac{96}{0.8} = £120$, not £115.20.

4. **Successive percentages multiply.** They never add.

   E.g., up 10% then up 10% is $1.1 \times 1.1 = 1.21$, a 21% rise. And up 20% then down 20% is
   $1.2 \times 0.8 = 0.96$ — you end up 4% *below* where you began, which surprises people every
   time.

5. **When the quantity is itself a percentage, say which measure you mean.** Points for the gap,
   per cent for the relative change.

   E.g., 5% to 6% is one percentage point and a 20% rise. "Rose by 1%" is the phrasing to avoid,
   because it reads as the relative change and is twenty times too small.

6. **The gap between the two is widest when the starting number is small.** That is exactly where
   people reach for the sloppier phrasing.

   E.g., 1% to 2% is one point and a doubling. Whoever wants the change to sound minor will say
   "one per cent".

---

## Where Will I Use This?

| Where | What it looks like |
|---|---|
| **ECON 201** | Inflation, growth rates, unemployment, interest rates — all of them percentages that change |
| **ECON 202** | Elasticity, which is one percentage change divided by another |
| **ECON 281** | Reading a coefficient as "a one-point rise in X is associated with…" and getting the units right |
| **ECON 310** | Proportional changes in optimisation, and anything written as a rate |
| **Outside economics** | Discounts, tips, interest, pay rises, tax bands, and reading the news without being misled |

Percentages and [fractions](guide.html?r=fractions) are the same idea with the denominator fixed
at 100, so if part 2 felt slippery, that nugget is the one to do alongside this. Elasticity,
when you meet it, is nothing but a percentage change over a percentage change.
