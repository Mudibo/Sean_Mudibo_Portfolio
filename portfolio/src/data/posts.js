import { Fragment, createElement } from 'react'

export const posts = [
  {
    slug: 'dissecting-machine-learning',
    title: 'The Invisible Intelligence Behind Your Everyday Life',
    date: '2026-08-07',
    excerpt:
      'From Netflix recommendations to fraud alerts and medical breakthroughs, discover the technology quietly making millions of decisions every single day.',
    content: createElement(
      Fragment,
      null,
      createElement(
        'p',
        null,
        'Imagine opening Netflix after a long day, only to find a movie that feels as though it was picked just for you. A few minutes later, your bank sends a notification asking whether you really made a transaction halfway across the world. Across town, a doctor reviews a scan that has already been flagged for signs of disease before a single diagnosis is made. At first glance, these moments seem completely unrelated. One is about entertainment, another about protecting your money, and the last could save a life. Yet behind each of them is the same remarkable idea. Computers are no longer limited to following instructions. They are learning from data, recognizing patterns that humans might miss, and helping us make faster, smarter decisions. That idea is called machine learning, and it is quietly becoming one of the most influential technologies of our time.'
      ),
      createElement(
        'p',
        null,
        'Unlike traditional software, which relies on rules written by programmers, machine learning enables computers to recognize patterns, learn from experience, and make predictions about situations they have never encountered before. This ability allows recommendation systems to understand what you might enjoy watching, helps banks detect fraud in seconds, supports doctors in identifying diseases earlier, assists farmers in predicting crop health, and even helps navigation apps find the fastest route through traffic. The more relevant data these systems learn from, the better they become at making informed decisions, often solving problems too complex for a list of predefined rules.'
      ),
      createElement(
        'p',
        null,
        'What makes machine learning so remarkable is not that it belongs to the future. It is that it has quietly become part of our everyday lives. Every personalized recommendation, spam filter, voice assistant, and fraud alert is a reminder that software is evolving beyond simply executing instructions. It is learning, adapting, and helping people make better decisions. As the amount of data around us continues to grow, machine learning will become even more central to the technologies we rely on. The question is no longer whether machine learning matters. The real question is how far it can take us.'
      ),
    ),
  },
  {
    slug: 'my-journey-in-computer-science',
    title: 'Coming Soon : My Journey in Computer Science',
    date: '2026-07-15',
    excerpt:
      'Coming Soon: A personal reflection on my experiences, challenges, and growth in the field of computer science.',
    content: createElement(
      Fragment,
      null,
      createElement(
        'p',
        null,
        ''
      ),
      createElement(
        'p',
        null,
        ''
      )
    ),
  }
]

// TODO: Replace placeholder post bodies with your final articles.
