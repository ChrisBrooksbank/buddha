# Bodhi · The Life of the Buddha

[![Bodhi’s opening screen, with the Buddha seated beneath a fig tree overlooking a sunlit valley](docs/bodhi.jpg)](https://chrisbrooksbank.github.io/buddha/)

**[Begin the journey ↗](https://chrisbrooksbank.github.io/buddha/)** · 10 min 22 sec · Six illustrated chapters · English narration and subtitles

Before the famous story of the Buddha sitting under a tree, there’s a quieter story about a boy sitting under another one.

While his father was at work, the boy sat in the shade of a rose apple tree. His mind settled. He felt a deep, unforced joy. Years later, weak from fasting, Siddhartha remembered that afternoon and wondered whether the very ease he had been denying himself might help him wake up. He decided to eat again.

That memory, preserved in [an early Buddhist discourse (MN 36)](https://accesstoinsight.org/tipitaka/mn/mn.036.than.html), is the turning point of **Middle Way**. Start there, or follow Siddhartha from the palace gates to his last journey on foot.

## Who was the Buddha?

Siddhartha Gautama grew up among the Shakyas near today’s border between Nepal and India. He probably lived in the fifth century BCE, though his exact dates remain uncertain. *Buddha* is a title meaning “awakened one.” *Bodhi* means awakening.

Buddhist communities passed down his teachings orally for generations. The accounts we have tell us both about a teacher who travelled across northern India and about how his followers understood his life. Bodhi draws on that storytelling tradition, including the sheltered prince’s encounters with an old man, a sick person, a corpse and a wandering ascetic. The paintings imagine those scenes.

For a closer look at the historical evidence and Gautama’s philosophy, see the [Stanford Encyclopedia of Philosophy’s entry on the Buddha](https://plato.stanford.edu/entries/buddha/). Inside Bodhi, open **Chapters → History & sources** to read the discourses behind the story.

## Six chapters, six questions

| Chapter | A question to carry into the story | Teaching |
| --- | --- | --- |
| 01 · The Prince | What can palace walls keep out? | Impermanence (*anicca*) |
| 02 · Departure | Why can even a happy moment leave us uneasy? | Suffering and dissatisfaction (*dukkha*) |
| 03 · Middle Way | When does effort get in its own way? | Balancing effort and ease |
| 04 · Awakening | When anger passes, what becomes of the “I” in “I am angry”? | Non-self (*anattā*) |
| 05 · First Teaching | How might awakening change the next thing we say? | The Noble Eightfold Path |
| 06 · Legacy | What continues after a teacher dies? | Karma, rebirth and community |

Select the **+** beneath a passage to pause the narration and open a short reflection. Close it to pick up where you left off.

![Chapter three in motion. Siddhartha kneels at the river as subtitles appear. The Middle Way reflection opens, then closes and playback resumes.](docs/journey.gif)

Use **←** and **→** to move between passages, **Space** to play or pause when the page has focus, and **CC** to toggle subtitles. You can also read with sound off. Bodhi respects your device’s reduced motion setting.

## Listening for the four verbs

In the [first discourse at the Deer Park (SN 56.11)](https://accesstoinsight.org/tipitaka/sn/sn56/sn56.011.than.html), the Buddha gives his five listeners a different task for each of the **Four Noble Truths**.

1. **Understand** suffering, including the strain of trying to hold on to things that change.
2. **Abandon** the craving that feeds it.
3. **Realise** for yourself that suffering can cease.
4. **Develop** the path that leads to its end.

That last task takes the teaching into ordinary life. Right speech is one part of the Eightfold Path. Imagine reading a cutting message and composing a perfect reply. In the instant before you press send, what do you hope your words will do?

## Run Bodhi locally

Clone the repository, then open [index.html](index.html) in a modern browser. The illustrations, fonts and audio are bundled, so the story works offline. No install or build step is required.

```sh
git clone https://github.com/ChrisBrooksbank/buddha.git
cd buddha
```

To explore the code, start with [story.js](story.js). It pairs each chapter with two spoken passages and keeps the camera and subtitles in step with playback. [captions.js](captions.js) holds the timed text for the twelve [MP3 tracks](narration/), generated locally with Kokoro’s George AI voice. The wind, river and bells come from [atmosphere.js](atmosphere.js), which synthesises them in the browser using the Web Audio API.

The illustrations and typefaces live in [assets](assets/). Font licences are included for [Cormorant Garamond](assets/cormorantgaramond-license.txt) and [DM Sans](assets/dmsans-license.txt).
