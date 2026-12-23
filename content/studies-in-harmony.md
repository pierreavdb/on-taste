---
title: "Studies in harmony"
subtitle: "Or: what an Amazonian tribe can teach us about valence"
description: "Is musical harmony good evidence for the Symmetry Theory of Valence? What the Tsimané, babies, amusics and brain-surgery patients say, and why roughness may be a better test."
author: "Pierre Vandenberghe"
date: 2026-12-10
toc: true
---

{{< demo src="demo1-chords" title="Two chords" caption=`Two chords: a major triad, then a cluster of neighboring notes.` >}}

If you grew up with Western music, you probably find the first of these chords pleasant and the second a bit awkward. Most Western listeners agree, and our reaction is so automatic that it feels like a fact about human hearing.

The Symmetry Theory of Valence (STV), first proposed by Mike Johnson in *[Principia Qualia](https://opentheory.net/2016/11/principia-qualia/)* (2016), offers a possible explanation. STV says that how good or bad an experience feels depends on how symmetric the underlying state of consciousness is, and harmony has been one of its go-to examples. As Johnson puts it in his [2021 primer](https://forum.effectivealtruism.org/posts/KNktjqYwQyvh2kutX/a-primer-on-the-symmetry-theory-of-valence): "harmony in the brain feels good, and dissonance feels bad." And in [the Qualia Research Institute’s (QRI) 2020 overview of the theory](https://qri.org/blog/symmetry-theory-of-valence-2020), Andrés Gómez-Emilsson says that "harmony basically feels good because it's symmetry over time", as well as "harmony is the leading predictor for whether a sound is going to be pleasant or unpleasant." When the harmonics of two notes line up, he notes, the result is “universally described as a more pleasant sound.”

Nobody can measure the symmetry of a conscious state directly, so STV has to be tested through proxies: things we can measure that should go along with it. Harmony is the most natural one. Chords are easy to make and easy to rate, have clear mathematical properties, and they've been studied for over a century. Harmonious chords should probably be correlated with harmony in the system that hears it.

In [On Taste](https://on-taste.xyz), I also leaned a lot on STV, with harmony as an example of near-universal agreement in aesthetics. I wrote that "humans generally enjoy harmonious sounds" and that "our brains come pre-equipped with certain preferences: symmetry, harmony, familiar forms".

So, this post asks a simple question: is harmony actually a good proxy for STV? If people like harmony because it's symmetric, that's real support for the theory. If they like it for some other reason (or if they actually don’t!), one of the theory's most intuitive examples stops working, and even if that doesn't invalidate it, we should maybe update a little away from it.

The stakes go beyond music. If STV is true, it could inform ethics and help us create technologies that steer experiences toward “better” states. QRI takes the theory seriously, and as one of their supporters, I want to help make sure it rests on good evidence. This is my main motivation for this research and this post.

So, let's take a little tour through the world of harmony.

## What makes a chord sound good?

Musicians call chords that sound smooth and stable *consonant*, and chords that sound harsh or tense *dissonant*. What in the sound makes the difference? There are two main candidates: whether the notes blend into each other, and whether they sound rough. Both are easiest to understand starting from a single note.

When you pluck a string or sing, you don't produce just one pitch. You also produce a stack of fainter, higher tones at exactly two, three, four (and so on) times the main frequency. These are called harmonics. You don't hear them as separate notes, but they're what makes a note sound full, and they're why a guitar and a voice singing the same note sound different. A tone with no harmonics at all, a "pure tone", sounds like the beep of a hearing test.

{{< demo src="demo2-harmonics" title="A pure tone, then its harmonics" caption=`A pure tone, then its harmonics added one at a time.` >}}

Now play two notes at once. Two pure tones at almost the same pitch drift in and out of step, so their combined loudness swells and fades a few times a second. This is called beating. Pull the pitches further apart and the swelling speeds up until you can't follow it anymore, and the sound turns harsh and grainy. That's roughness. Pull them further apart still and it fades, and you hear two distinct, clean notes.

{{< demo src="demo3-beating" title="Two pure tones moving apart" caption=`Two pure tones moving apart: slow beating, fast beating, roughness, two clean notes.` >}}

Two neighboring keys on a piano, an interval called the minor second, are close enough to sound rough like this, and so are many of their harmonics. In the 1860s, the physicist Hermann von Helmholtz argued in *[On the Sensations of Tone](https://en.wikipedia.org/wiki/Sensations_of_Tone)* that roughness is essentially what dissonance is.

The other candidate is blend. (The technical term is harmonicity, but I'll use blend here.) Take two notes where one vibrates exactly twice as fast as the other. That's an octave (like a C and the next C up on a piano). Every harmonic of the higher note lands exactly on a harmonic of the lower one, so together they look like the harmonics of a single lower note, and the ear tends to hear them as one sound. A fifth, where one note vibrates one and a half times as fast as the other, fits almost as well. The minor second, our rough example from before, also hardly fits at all: its harmonics land all over the place.

<figure>
  <img src="/images/harmony/muller-fmp-fig5-4.png" alt="The first sixteen harmonics of a low C written as notes on a staff. Arrows mark the intervals between them: the octave between harmonics 1 and 2, the fifth between 2 and 3, and so on up to the minor second between 15 and 16." class="img-full">
  <figcaption>The harmonics of a single note, and the intervals between them. Figure 5.4 from <a href="https://www.audiolabs-erlangen.de/resources/MIR/FMP/C5/C5S1_Intervals.html">Meinard Müller, FMP Notebooks</a>, <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a>.</figcaption>
</figure>

Blend matters even within a single note. Nudge each harmonic of a normal note slightly off its exact multiple, and it starts to sound like a bell or an out-of-tune piano. It's barely rough, because the harmonics are still far apart, but Western listeners reliably like it less than the normal version.

{{< demo src="demo4-inharmonic" title="A normal note and a nudged note" caption=`A normal note, and the same note with its harmonics nudged off.` >}}

To recap, roughness and blend are two separate properties of a sound. Consonance and dissonance are our subjective judgment of it. So when a study calls a chord “consonant” or “dissonant”, that’s just a label for how Western listeners usually hear it: a fifth is consonant, a minor second is dissonant. People have argued since Helmholtz about which property drives that judgment.

It's hard to tell, since in ordinary music the two go together: the rough chords are mostly the same ones that blend poorly. But people differ in how strongly they react to each one, and that lets you pull them apart. [McDermott, Lehr and Oxenham (2010)](https://doi.org/10.1016/j.cub.2010.04.019) tested more than 250 people and found that how much someone liked consonant chords tracked how much they liked blend, and how many years they'd played an instrument, but not how much they disliked roughness. So for these listeners, blend seems to be what makes a chord sound good.

In [QRI's 2020 STV overview](https://qri.org/blog/symmetry-theory-of-valence-2020), both properties come down to symmetry. For blend, that's easy to see: a well-blended chord makes a sound wave that repeats quickly and regularly, almost like a single note. That's its "symmetry over time". For roughness, it's unclear: QRI says beating breaks the symmetry, but beating is itself also a perfectly regular swell in loudness. So blend seems like a more solid test here. If its symmetry is why harmony feels good, people everywhere should like it. Well, do they?

## The Tsimané

For a long time, the pleasantness of consonance was treated as a fact about human hearing. Pythagoras tied it to simple number ratios, Helmholtz to roughness, and infant studies seemed to show it from birth. The catch is that nearly everyone ever tested grew up surrounded by Western harmony. To know whether the preference is built in, you need listeners who didn't.

<figure>
  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Ind%C3%ADgenas_Tsimanes_pescando_sobre_el_atardecer.jpg/960px-Ind%C3%ADgenas_Tsimanes_pescando_sobre_el_atardecer.jpg" alt="Tsimané people fishing from a riverbank at sunset" class="img-large">
  <figcaption>Tsimané fishing at sunset. Photo: <a href="https://commons.wikimedia.org/wiki/File:Ind%C3%ADgenas_Tsimanes_pescando_sobre_el_atardecer.jpg">Luis Enrique Poggi Montalvo</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>, via Wikimedia Commons.</figcaption>
</figure>

The Tsimané are an Indigenous people of the Bolivian Amazon. When the MIT hearing researcher Josh McDermott and his colleagues worked with them in the mid-2010s, many of their villages had very little contact with Western music. Tsimané songs are traditionally sung by one person at a time, usually without instruments. The Tsimané aren't musically naive; their musical diet is just very different from ours.

[McDermott and colleagues (2016)](https://doi.org/10.1038/nature18635) played them a range of chords and asked how pleasant each one sounded, on a four-point scale. The Tsimané rated the “consonant” and “dissonant” chords *about the same*. Americans tested the same way preferred the consonant chords, and so did Bolivians in a nearby town and in La Paz, more strongly the more Western music they'd heard.

Maybe the Tsimané just didn't understand the task? It seems they did: they preferred laughs to gasps, for example, so they knew how to rate pleasantness. And they disliked roughness *as much as Americans did*. In that test they heard two pure tones a semitone apart, either both in the same ear, where they beat and sound rough, or one in each ear, which removes most of the roughness (beating only happens when both tones reach the same ear). They clearly liked the rough version less.

{{< demo src="demo5a-ears" title="Two tones in the same ears or one per ear" caption=`The rough pure-tone pair, and the same two tones one per ear. Headphones needed.` >}}

Two later studies from the same lab filled in the picture. [McPherson and colleagues (2020)](https://doi.org/10.1038/s41467-020-16448-6) asked Tsimané listeners how many notes they heard in each chord. Like Americans, if a little less strongly, they tended to hear consonant intervals as fused into one sound. So they hear the blend; it just doesn't make the chord any more pleasant to them. Then [McPherson-McNato and colleagues (2025)](https://doi.org/10.1016/j.cognition.2025.106333) compared Tsimané in remote villages, Tsimané in better-connected villages, Tsimané living in town, and Bostonians (a North American tribe). The more Western music a group had heard, the more they liked blend. For single notes, the preference for a normal note over a “nudged” one went from about zero in the remote villages to 0.25 rating points in the better-connected ones, 0.38 in town and 0.51 in Boston.

{{< imgcap src="/images/harmony/fig1-exposure.png" alt="Line chart: preference for a normal over a nudged note, and for consonant over dissonant intervals, rises from about zero in remote Tsimané villages to about 0.4 to 0.5 rating points in Boston, as exposure to Western music grows." >}}

So far, liking blend looks like a taste people pick up from their music. Roughness is different. The Tsimané dislike it as much as anyone, at least on its own. But that's one people, studied by one lab. What do other cases tell us?

## A tour of the literature

### Babies

The classic studies say infants prefer consonance. Two- and four-month-olds look longer at a speaker playing consonant intervals ([Trainor, Tsang & Cheung 2002](https://doi.org/10.1525/mp.2002.20.2.187)), and two-day-olds prefer a Mozart minuet to a dissonant version of it ([Masataka 2006](https://doi.org/10.1111/j.1467-7687.2005.00462.x)). But in both cases the dissonant versions blended less well and were also *rougher*, so a dislike of roughness alone could explain the results. And when [Plantinga and Trehub (2014)](https://doi.org/10.1037/a0033471) re-ran this kind of test with better controls, six-month-olds showed no preference at all. After three minutes of hearing one version, they preferred whichever one they'd just heard, consonant or dissonant. Six-month-olds, it seems, mostly like what they know.

Newborns' brains do respond differently to consonant and dissonant intervals ([Barbieri et al. 2026](https://doi.org/10.3758/s13423-026-02911-w)). But hearing a difference isn't the same as preferring one side of it. Further, we don’t know that babies start out liking blend. At most, they dislike roughness.

### Children

This is where the two properties have been pulled apart most cleanly. [Weiss, Cirelli, McDermott and Trehub (2020)](https://doi.org/10.1037/xge0000680) tested children aged six to ten, and adults, on chords, on normal versus nudged notes, and on rough tone pairs. Liking for consonance grew with age and musical training, and it tracked liking for blend. Dislike of roughness had nothing to do with age or training. Western children grow into the taste for blend, while their reaction to roughness stays put.

### Animals

We share most of our hearing machinery with other mammals, from the inner ear up to the auditory cortex, and marmoset monkeys even have neurons tuned to pitch, the very thing blend depends on ([Bendor & Wang 2005](https://doi.org/10.1038/nature03867)). So if harmony felt good simply because brains find symmetric sound easy to handle, other mammals should like it too.

Mostly, they *don't*. Cotton-top tamarins, a small monkey, showed no preference for consonance ([McDermott & Hauser 2004](https://doi.org/10.1016/j.cognition.2004.04.004)), and rats can learn to tell chords apart but don't generalize to new ones the way people do ([Crespo-Bojorque & Toro 2015](https://doi.org/10.1037/a0037991)). Newly hatched chicks ([Chiandetti & Vallortigara 2011](https://doi.org/10.1177/0956797611418244)) and one infant chimpanzee ([Sugimoto et al. 2010](https://doi.org/10.1007/s10329-009-0160-3)) did prefer consonant music, but neither study separated the two properties: the dissonant versions blended less well and were also rougher, so the chicks and the chimp may simply have disliked roughness, like every human group so far.

### Amusics

Amusia is a lifelong difficulty with pitch: people with it struggle to follow a melody or notice a wrong note. [Cousineau, McDermott and Peretz (2012)](https://doi.org/10.1073/pnas.1207989109) found that amusics can't hear blend and don't prefer it, while disliking roughness as much as anyone. The surprise came later: on EEG, amusics' brains respond to blend roughly normally in the early stages of hearing ([Graves et al. 2023](https://doi.org/10.1162/jocn_a_01973)). So their brain does seem to pick up blend, but the signal gets lost before they can consciously hear it, let alone like it.

### Brain surgery

[Gosselin and colleagues (2006)](https://doi.org/10.1093/brain/awl240) tested patients who'd had parts of the medial temporal lobe removed, mostly to treat epilepsy. Those missing part of the parahippocampal cortex rated dissonant music as slightly *pleasant*. Yet they still noticed the wrong notes, and could still tell happy music from sad. Their hearing worked fine; what had gone was the “unpleasantness” of dissonance. Again, the study didn’t separate blend from roughness, though, so we can’t tell which one had stopped bothering them.

One reading here is that hearing a chord and disliking it happen in different places. The auditory system does the hearing, and a region like the parahippocampal cortex, tied to emotion and memory, may help attach the “valence sign”.

### Other cultures

In northwest Pakistan, [Lahdelma and colleagues (2021)](https://doi.org/10.1111/nyas.14655) found that the Khowar and Kalash peoples shared British listeners' dislike of a very rough cluster of notes, while their liking for the major chord depended on how familiar it was.

When they had to pick between chords, the major chord actually came last, behind even the rough cluster. Among British listeners the major chord came first.

In Lithuania, a singing tradition called Sutartinės is built around intervals that are deliberately rough. [Armitage and colleagues (2023)](https://doi.org/10.1371/journal.pone.0294645) tested expert Sutartinės singers in two ways. A quick reaction-time task, which picks up gut reactions people can't easily control, showed the same aversion to a rough interval as in everyone else. But when asked directly how they liked it, the singers rated it more positively than other groups did. Their training changed their opinion of roughness, not their gut reaction to it.

And not all beating is unwelcome: across 235,000 judgments from the US and South Korea, slow beats were actually liked, and only fast, rough ones disliked ([Marjieh et al. 2024](https://doi.org/10.1038/s41467-024-45812-z)).

Across very different musical cultures, the dislike of roughness travels well, and the liking for blend doesn't.

### What it adds up to

We can be fairly confident that liking blend is learned, and that disliking roughness is built in, or close to it. Two very different groups hear blend without caring much about it: the Tsimané because of their culture, and young children because they haven't learned to yet. Amusics are the mirror image: they can't hear blend, and they don't like it either.

For STV, then, the evidence splits in two. The clearly symmetric part, blend, is liked only by people who learned to like it. The unclear part, roughness, is disliked almost everywhere.

{{< imgcap src="/images/harmony/fig2-routes.png" alt="Two-by-two grid. Hears blend and likes it: Western adults. Hears blend but does not care: the Tsimané and young children. Does not hear blend and does not care: amusics. Does not hear blend but likes it: nobody found." >}}

## Is harmony a good proxy for STV?

So far, we’ve mostly talked about mechanisms to get to a feeling of like/dislike. STV is a claim about what the feeling *is*, so the two don't necessarily compete. Learning to like blend could be exactly how a brain comes to settle into a more symmetric state when it hears a chord. So "liking blend is learned" doesn't refute STV.

But the evidence can narrow down where the symmetry would have to be. There are four candidates: the sound, the ear’s encoding of it, the brain as a whole, and the experience itself. They roughly follow [Gómez-Emilsson's own map](https://qri.org/blog/symmetry-theory-of-valence-2020), which expects symmetry "all across the board" in pleasant states.

<figure>
  <img src="/images/harmony/qri-stv-slide21.png" alt="QRI diagram with five linked boxes: stimuli, endogenous bodily state, CNS state, formalism, and phenomenology of valence. Above each are the features or measurements that could show its symmetry, such as EEG coherence for the CNS state." class="img-full">
  <figcaption>Gómez-Emilsson’s map of where symmetry could show up. Slide from <a href="https://qri.org/blog/symmetry-theory-of-valence-2020">QRI’s 2020 overview</a>.</figcaption>
</figure>

The first is the **sound** itself. The 2020 STV overview calls the symmetry of the stimulus "the leading factor" in how pleasant the resulting state is. For blend, that doesn't hold up: the Tsimané hear the same regular sound waves as Americans and don't prefer them. We can be fairly confident about this.

The second is the **ear**, or more exactly the way the auditory system represents a sound. Maybe what matters isn't the sound wave but how cleanly the brain encodes it. It’s an idea I talked about in *On Taste*, which leaned on [Bidelman and Krishnan's (2009)](https://doi.org/10.1523/JNEUROSCI.3900-09.2009) finding that consonant intervals produce stronger, more regular responses in the auditory brainstem.

That finding seems real, at least with synthetic tones (with natural instrument sounds it may not hold, [Cousineau et al. 2015](https://doi.org/10.1371/journal.pone.0145439)). Now, nobody claims the liking itself happens in the ear: a lot still happens in between, including priors, context, personal experience, and so on. But in Bidelman and Krishnan’s words, cleaner encoding “may be one reason” we prefer consonance. If so, people who pick up blend better should like it at least a bit more. McDermott's 2016 study lets us check, because it also measured how well each person could tell a normal note from a nudged one, which is a decent test of how well someone's ear picks up blend. The Tsimané who were best at it still showed no preference for consonance, while the Americans who were worst at it still did.

The other groups point the same way. Amusics' brains register blend with no liking. The surgery patients heard dissonance fine and lost only the unpleasantness. In each case the clean encoding is there and the valence isn't. Clean encoding may well be needed (it’s hard to like a blend you can’t hear), but it doesn’t seem to be the source of the liking. So we can be moderately confident that if valence is symmetry, it’s not the symmetry of the ear’s encoding.

The third place is the **brain** as a whole, which is closer to what Johnson's primer meant by "harmony in the brain". As far as I can find, nobody has tested this with music. But the evidence does say where to look: if valence is symmetry, there should be a proxy across the whole brain, or at least in the emotion and valuation systems.

One lead is to describe brain activity as a mix of standing waves, a bit like the harmonics of a guitar string ([Atasoy et al. 2016](https://doi.org/10.1038/ncomms10340)). QRI has [proposed](https://qri.org/blog/quantifying-bliss) scoring how consonant those waves are with each other: the more consonant, the better the person should feel. This is still all very speculative, but it should become testable soon.

The fourth place is the one STV is “officially” about: the **experience** itself. In *Principia Qualia*, valence is the symmetry of a mathematical object that matches the experience, not the brain. Nobody can measure that object, so in practice the theory gets tested through the brain, on the assumption that the two line up. That's reasonable, but it comes with a risk. If brain tests keep failing, the theory can always retreat to the experience, where no test reaches. STV does make [real predictions](https://qualiacomputing.com/2021/10/31/on-dark-rooms-jhanas-ecstasy-and-the-symmetry-theory-of-valence/) about brain-wide harmony. But about one test, of consonance between the brain's own harmonics, the 2020 overview says that failing it "doesn't invalidate" the theory. For STV to stay useful, it has to say ahead of time which brain results would count against it.

So is harmony a good proxy for STV? Not really. The theory survives, because its deeper versions haven't been tested. But harmony can't be its easy evidence: the symmetry in harmony is there for everyone, while the pleasure is there only for people raised on it. If I were making the case for STV, I wouldn't lead with it.

## What about roughness?

If blend is a weak proxy, is there something better in the same data? Roughness is the obvious place to look. The dislike of roughness showed up in every human group we looked at, and it doesn't budge with training. Reactions this universal are rare in aesthetics, and they're what you'd want for testing a theory of valence, because they don't depend on what someone grew up with.

But roughness can't be a proxy in the way harmony was meant to be. Harmony looked promising because two links seemed to hold: the sound is symmetric, and symmetric sounds feel good. With roughness, we're sure about the feeling but not about the symmetry. Rough tones also blend poorly, which could count as broken symmetry. But split between the ears, they blend just as poorly and bother people much less.

So on its own, roughness is weak evidence for STV. What roughness does offer is a reliable way to make nearly anyone *feel a little worse*, whatever music they grew up with. That makes it a good test: play a rough sound, and see whether the brain's state gets less symmetric.

But why would this dislike be built in? The best explanation I found is that roughness works as an alarm. [Arnal and colleagues (2015)](https://doi.org/10.1016/j.cub.2015.06.043) showed that human screams occupy their own acoustic niche: a loudness flutter of about 30 to 150 times a second, squarely in the roughness range, which ordinary speech avoids. Rough sounds are detected faster and engage brain regions involved in assessing danger ([Arnal et al. 2015](https://doi.org/10.1016/j.cub.2015.06.043), [2019](https://doi.org/10.1038/s41467-019-11626-7)). A rough sound coming toward you even widens the zone around your body that you treat as needing defense ([Taffou et al. 2021](https://doi.org/10.1038/s41598-020-79767-0)). Adding chaotic irregularities to the calls of 18 bird and mammal species makes them sound more alarming to people ([Terrade et al. 2025](https://doi.org/10.1016/j.isci.2025.112600)). And musicians exploit all of this: horror soundtracks copy the roughness of screams ([Trevor et al. 2020](https://doi.org/10.1121/10.0001459)), and distorted guitars imitate the rough edge of a strained voice ([Bryant & Smaldino 2025](https://doi.org/10.1098/rstb.2024.0014)).

<figure>
  <img src="/images/harmony/taffou2021-fig1.png" alt="Two diagrams of the experiment. Top: timeline of a trial, with a three-second sound and a touch at one of seven moments. Bottom: a listener seen from above, with a sound approaching from five meters away, behind and to the left, while the left hand is touched." class="img-large">
  <figcaption>How Taffou and colleagues tested it: a sound approaches from behind while the listener reacts to a touch on the hand. Figure 1 from <a href="https://doi.org/10.1038/s41598-020-79767-0">Taffou, Suied &amp; Viaud-Delmon (2021)</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</figcaption>
</figure>

{{< demo src="demo6-scream" title="A rough cry and a smooth one" caption=`A scream-like rough cry, and a smooth one.` >}}

We should be moderately confident in this: it explains why the aversion shows up in every human group tested and ignores training, and also why people sometimes go looking for roughness when they want intensity. But two findings complicate this.

### 1. More synchrony, worse feeling

[Arnal and colleagues (2019)](https://doi.org/10.1038/s41467-019-11626-7) found that rough sounds make large brain networks *more* synchronized: many regions start firing in step with the sound's flutter. And the more synchrony a sound caused, the more unpleasant people found it.

As far as I can find, that's the closest anyone has come to testing STV in this context, and the result isn’t really in its favor. Synchrony is a kind of order, and a simple reading of STV would expect more order to feel better, not worse. Still, there's a way out: in the [2020 overview](https://qri.org/blog/symmetry-theory-of-valence-2020), Gómez-Emilsson says a very synchronized brain could still feel bad, for example if half of it locks to one rhythm and the other half to a slightly different one. Arnal's study only measured how well the brain followed the sound's rhythm, so it can't tell us whether that's what happened.

### 2. The immunity of rough chords

The second finding comes from the Tsimané again. If roughness is an alarm, dissonant chords should set it off, since they're rough too. Yet the Tsimané didn't mind them.

Maybe the chords just weren't very rough? We can check, because they were made digitally, and there are formulas that estimate how rough a sound is. By those formulas, the minor-second chord the Tsimané heard was rougher than the pair of pure tones they disliked, since its harmonics are rough as well. The pair cost almost a full point on the four-point scale. The chord should have cost at least as much, and it cost nothing: they rated it as highly as a single note. For good measure, I tried about a hundred versions of the formulas in case one was off. They all rate the chord as the rougher of the two.

{{< demo src="demo5b-chord" title="A rough pair and a rough chord" caption=`The rough pure-tone pair, and a minor-second chord that is at least as rough by the formulas. Does the chord bother you as much?` >}}

{{< imgcap src="/images/harmony/fig3-chord-penalty.png" alt="Bar chart of Tsimané liking ratings from 1 to 4. Smooth two tones 3.0, rough two tones 2.2. Single note 2.6; rough chord predicted 1.7 or lower; rough chord as rated 2.6." >}}

Was the study too small to see it? Probably not. The lab's much larger 2025 study, with 107 Tsimané and about 10,000 ratings, does find a small dip for the roughest interval, so roughness counts a little inside chords, but only a tenth to two thirds as much as on its own, depending on the formula.

Amusics show the same pattern: they dislike a rough pair of pure tones, but not rough chords ([Cousineau et al. 2012](https://doi.org/10.1073/pnas.1207989109)). Inside a chord, much of the roughness stops mattering. Why?

One answer is about sources. Your ear doesn't just take in a jumble of frequencies: it sorts them into separate sounds, the way you pick out one voice in a noisy room. A scream is one sound, from one throat, and the roughness is inside it. Two pure tones close in pitch also merge into one sound that wobbles. A chord of full notes is different. Each note's harmonics blend together, and that holds each note together as a sound of its own. So in a minor-second chord, the ear hears two separate notes rubbing against each other, not one rough sound. Now suppose the alarm isn't set off by roughness anywhere in what you hear, but only by a single sound that is rough in itself, like a scream. Then two notes that are rough only together would mostly fail to set it off. The idea that dissonance is less noticeable when notes are heard as separate sounds is old ([Wright & Bregman 1987](https://doi.org/10.1080/07494468708567054)), but as far as I can find, nobody has tested whether it makes roughness less unpleasant.

An experiment we could run is taking a rough pair of tones and playing it two ways with the same computed roughness: once as a single fused sound, and once split between two "instruments", each tone with its own timbre and starting a moment apart, so the ear hears two sources. Ask people how unpleasant each version is, and also how rough it sounds. If the alarm is about sources, the split version should be less unpleasant. The second question tells you how: whether splitting makes the roughness sound weaker, or only makes it bother people less.

{{< demo src="demo7-sources" title="One sound or two instruments" caption=`The same roughness as one sound, then split between two "instruments" (different timbres, staggered starts).` >}}

There are other explanations. People who listen to a lot of music might learn to tune out roughness in chords, the way you stop noticing a noisy fridge, because in music it never comes with any danger. That fits the Sutartinės singers, and the amusics, who grew up hearing Western music. It fits the Tsimané badly though, since they rarely hear chords at all.

So roughness makes a better test than blend: its valence is shared, probably built in, and there's a plausible story for why. But it isn't support for STV yet. The one brain result so far points the wrong way, and a fair test would need rough sounds that people actually mind, like a single rough source rather than a chord.

## Where to go from here

The next step I'm most likely to take is the whole-brain question, using an existing EEG dataset. [Kirsanov et al. (2025)](https://doi.org/10.3389/fnhum.2025.1689067) recorded 30 people's EEG along with how pleasant each of them found each chord, and the data are available on request. People differ a lot in how much they like consonance, so the question is whether a symmetry measure of brain activity follows the person's liking or just the sound. If it follows the liking, that's a real point for STV. One candidate measure is [QRI's own consonance-dissonance-noise signature](https://qri.org/blog/quantifying-bliss), which works much like a roughness formula. Those formulas overpredicted how much the Tsimané would dislike chords, though brains may differ. It was also designed for fMRI, so we'd have to fix its EEG settings before looking at the data.

The sources experiment above is cheap and could be run online. And other singing traditions that cultivate roughness, like Bosnian ganga, have never been studied with listeners.

So where does that leave things? We can be fairly confident that liking blend is learned, and moderately confident that disliking roughness is built in and works like an alarm. Inside chords, roughness counts for much less than on its own, and nobody knows why yet.

For STV, it's a mixed result. Harmony doesn't work as evidence for the theory, and that should worry anyone who has been using it that way, me included. But the deeper version, about the symmetry of the whole brain state, again, hasn't really been tested, and if the sweetness of a chord is learned, there could still be a symmetric brain state that the learning produces. The search for shared ground in valence and aesthetics isn't over either. It just looks more promising to start from reactions that really are universal, like the dislike of a rough sound, than from the ones a culture teaches.

*Thanks to Josh McDermott and Malinda McPherson-McNato, who answered my questions and shared their data.*

<p class="disclaimer"><em>Disclaimer: I had help from an LLM with the research and some of the writing in this post. I don’t necessarily enjoy AI-assisted writing, but I’m a dad with a full-time job (and I don’t speak English natively), so the choice was between getting this post to you now or spending additional weeks on it. If you’d like to see more writing that’s fully my own, consider <a href="https://pierreavdb.substack.com/subscribe">supporting me</a>.</em></p>

---

**A note on the numbers.** Most of this post rests on published studies, linked throughout. Two results are my own analysis: how rough the Tsimané’s chords were compared with the pair of pure tones, and how much roughness counted in the 2025 data. Claude Opus 5.5 wrote the code for both. The code is available on request. The 2025 ratings were shared by the authors, so please ask them for the data.
