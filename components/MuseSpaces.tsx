import CopyPromptButton from './CopyPromptButton'

const SPACES = [
  {
    name: 'Fitness Tracker',
    category: 'Health & fitness',
    description:
      'My full workout tracker. Programs split into push, pull, and legs days, set-by-set logging, and the one feature every gym app should have: swapping an exercise mid-workout without losing the sets I\'ve already done.',
    prompt:
      'Build me a fitness tracker: workout programs split into push, pull, and legs days; an exercise library I can add to over time; logging for sets, reps, and weight on every exercise; a way to swap an exercise mid-workout without losing sets I\'ve already logged; and a history of completed workouts I can look back on. Keep it fast to use mid-workout, with big tap targets.',
  },
  {
    name: 'Meal Prep & Grocery Planner',
    category: 'Household',
    description:
      'How my family actually eats. I plan the week once — a Sunday batch cook plus a few dinners — and it builds my grocery list for me. No more standing in the store trying to remember what we needed.',
    prompt:
      'Build me a meal planning app: a weekly planner for breakfasts, lunches, and dinners; a recipe library where each recipe has ingredients, servings, and nutrition info; the ability to drop recipes into the week and automatically build one combined grocery list from everything planned; and support for batch cooking, where one cooking session covers multiple meals. My household is 2 adults and 2 kids, and the kids eat what we eat.',
  },
  {
    name: 'Book Summary Library',
    category: 'Learning',
    description:
      'I learn better by listening than reading, so I turned my reading list into a podcast. Every book becomes a six-episode audio series, and my week with a book includes a debate episode, a real person\'s story, and practice conversations. This is the one I\'m building my 2027 reading around.',
    prompt:
      'Build me a book summary library: I add a book by title, and you produce a six-episode audio summary series (10–15 minutes each) covering its essence, key points, and best quotes, in a conversational two-host podcast style. Organize my books into categories and shelves (currently reading / finished), save my listening position per episode, and let me ask questions about any episode and get answers back in both audio and text.',
  },
] as const

export default function MuseSpaces() {
  return (
    <section className="muse-spaces" id="muse">
      <div className="container">
        <p className="section-label">Muse Spaces</p>
        <h2 className="section-title">There&apos;s more than one way to build an app</h2>
        <p className="muse-intro">
          TalkCents, DinnerDeck, and PRoof are traditional apps — I wrote the code, shipped them, and anyone can sign up and use them today. But lately I&apos;ve also been building inside Muse, where the &apos;code&apos; is a conversation. I describe what I want, and Muse builds me a working app (a Space) that lives right in my chat. Below are three I use every week — and I&apos;m giving you the exact prompts I started with, so you can paste one into Muse and build your own version today, customized to your life.
        </p>

        <div className="muse-list">
          {SPACES.map((space) => (
            <article key={space.name} className="muse-card">
              <div className="muse-card-header">
                <h3 className="muse-name">{space.name}</h3>
                <span className="muse-category">{space.category}</span>
              </div>
              <p className="muse-desc">{space.description}</p>
              <div className="muse-prompt-block">
                <div className="muse-prompt-top">
                  <span className="muse-prompt-label">Starter prompt</span>
                  <CopyPromptButton text={space.prompt} />
                </div>
                <pre className="muse-prompt">{space.prompt}</pre>
              </div>
            </article>
          ))}
        </div>

        <p className="muse-closing">
          Same builder, two ways of building. If you try one of these prompts, I&apos;d love to hear what you made — my links are at the top of this page.
        </p>
      </div>
    </section>
  )
}
