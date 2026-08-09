import { Fragment, createElement } from 'react'

export const posts = [
  {
    slug: 'you-clicked-it-they-learned-from-it',
    title: 'You Clicked It. They Learned From It.',
    date: '2026-08-09',
    excerpt:
      'What if the everyday choices your customers make are revealing more about your business than you realize?',
    content: createElement(
      Fragment,
      null,
      createElement(
        'p',
        null,
        'You search for a pair of running shoes online. You click on one. Then another. You leave without buying anything. A few days later, you return, and something feels different. The shoes are still there, but now you are also seeing running socks, sports watches, and a few other things that somehow fit what you were looking for. You open Spotify, and a playlist appears filled with songs you actually enjoy. Netflix seems to do the same with movies. Then your bank sends you a message asking whether you really made a transaction that looks unusual. You never sat down and told any of these companies what you wanted. You simply clicked, searched, watched, listened, bought, and moved on. So how did they know?'
      ),
      createElement(
        'p',
        null,
        'The answer is hiding in something you probably never think twice about: the trail you leave behind. Every product you view, every song you skip, every purchase you make, and every transaction you complete adds another small piece to the picture. One interaction tells a business very little. Thousands of them can tell a very different story. People who bought one product often bought another. Customers who behaved one way often returned in a similar way. Sales rose at certain times and fell at others. Transactions that looked normal most of the time could suddenly look very different. Instead of creating a rule for every possible situation, businesses can allow systems to learn from what has happened before and use those patterns to make informed predictions about what might happen next. That is where machine learning quietly enters the story.'
      ),
      createElement(
        'p',
        null,
        'Now bring that idea closer to home. Imagine an online shop in Nairobi noticing that customers who browse sneakers often end up buying socks or sportswear. After enough interactions, the shop could begin recommending those products to customers with similar behavior. A supermarket has a different problem. Every week, it has to decide how much milk, bread, or drinks to put on its shelves. Its sales history may contain patterns around weekends, holidays, promotions, and seasonal demand that are difficult to spot by simply looking at the numbers. A restaurant faces the same uncertainty every Friday evening: how much food should the kitchen prepare? Too little and customers leave disappointed. Too much and food may go to waste. What if the business could learn from its previous sales and anticipate demand before the evening begins? Suddenly, the data sitting quietly in the business is no longer just a record of the past. It becomes a glimpse into what could happen next.'
      ),
      createElement(
        'p',
        null,
        'And perhaps that is the most interesting part. Machine learning does not need to run a business or replace the person making the decisions. It can simply reveal something that was already there but difficult to see. An online shop can understand its customers a little better. A supermarket can make a more informed decision about what to stock. A restaurant can prepare for demand instead of reacting to it. The same idea behind the recommendations you see on Amazon or Spotify can exist on a much smaller scale, using the information an ordinary business collects every day. Every purchase, every customer, every busy afternoon, every quiet Monday, and every product left sitting on a shelf leaves behind a clue. Most of the time, we simply move on to the next transaction, the next customer, the next day. But somewhere in all those ordinary moments, patterns are quietly taking shape. And perhaps the more interesting question is, what happens when someone finally notices them?'
      ),
    ),
  },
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
]

// TODO: Replace placeholder post bodies with your final articles.
