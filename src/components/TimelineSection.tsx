import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const events = [
  {
    date: "Day 1",
    title: "The Day We First Met 💫",
    description: "The first day I met you was on the college bus. It was my first day of college. I entered the bus and just looked at all the faces… and then there was you. Out of everyone on that bus, the most beautiful girl I saw was you. That cute, sleepy little face? Yeah, I was lowkey crushing on you from Day 1😭💖.I never, ever expected that you’d end up being my girlfriend in this lifetime… but here we are, and honestly, that’s the best plot twist ever 💖😭",
  },
  {
    date: "Week 2",
    title: "Our First Call 📞",
    description: "Of course, our first call wasn’t all flirty and full of love — it was literally a math study session 😭📚 And not me teaching you math that I barely even knew myself… I was lowkey learning it first just so I could teach you and spend more time with you 😌 From those tiny study sessions, our calls slowly became friendlier… a little dirtier 👀… and now we literally talk for hours whenever we call. We’re not always on call or calling each other regularly, but somehow when we do, it just hits different every single time 💕",
  },
  {
    date: "Month 1",
    title: "Our First Date 🌹",
    description: "Our first date was such a unique and special one 🥺✨ Not fancy, no fancy bike, no fancy outfits — just the two of us in our regular college fits. We went to that church up on the hill, walking up all shy and excited at the same time. We didn’t even find any big spots there, not even the Jesus statue we were looking for 😭 but none of that mattered. It was the first time we held hands… and that moment? I could never forget it in my entire life. Like daaamn brooooo, that memory is permanently saved in my heart 💖 I really hope we never stop going on simple dates in our regular college fit checks, because honestly, that’s our vibe and I love it.",
  },
  {
    date: "Month 3",
    title: "Our First Fight (but still cute) 😅",
    description: "Our first fight was definitely about us getting jealous over a small misunderstanding 😭 (and honestly, we only ever fight because of misunderstandings, not because either of us actually messes up). It was that cute little jealous fight even before we officially started our relationship — the one that made you jealous and somehow made our love even stronger 🥺💗 Lowkey the cutest, coziest jealous moment ever. One thing I really love about us is that we never drag fights for days. No matter how serious it feels, we sort it out within the same day and wake up happy the next morning like nothing happened. That’s elite behavior fr. One of my absolute favorite parts of our relationship is how we choose “sorry” over ego. Sometimes we even apologize when we didn’t really do anything wrong, just to protect us > pride. I hope we keep having those tiny, cute little fights that we overcome together and later laugh about as sweet memories 💞",
  },
  {
    date: "Now",
    title: "Today ❤️",
    description: "Every day with you feels like a gift I never want to stop unwrapping 🎁💖 I’m never losing interest — if anything, I’m getting more obsessed with you every single day (in the cutest way possible, okay? 😌). I literally can’t even go an hour without us fixing things if we fight. We argue, we talk, we fix it — and somehow we always come back stronger. That’s our thing. I just hope this love always stays this pure, this soft, this us… and that we’ll always be that cute couple no matter what 🤍✨",
  },
];

const TimelineCard = ({ event, index }: { event: typeof events[0]; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      className="glass-card rounded-2xl p-6 md:p-8 min-w-[300px] md:min-w-[350px] max-w-[380px] flex-shrink-0 cursor-pointer group"
      initial={{ opacity: 0, y: 50, rotateX: 10 }}
      animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      whileHover={{
        scale: 1.05,
        rotateY: 5,
        boxShadow: "0 0 30px hsl(340 80% 60% / 0.3)",
      }}
      style={{ perspective: 1000, transformStyle: "preserve-3d" }}
    >
      <span className="text-sm font-body text-romantic-pink uppercase tracking-widest">
        {event.date}
      </span>
      <h3 className="font-display text-xl md:text-2xl text-foreground mt-2 mb-3">
        {event.title}
      </h3>
      <p className="font-body text-muted-foreground text-sm leading-relaxed">
        {event.description}
      </p>
      <div className="mt-4 h-0.5 w-0 group-hover:w-full bg-gradient-to-r from-romantic-pink to-romantic-red transition-all duration-500" />
    </motion.div>
  );
};

const TimelineSection = () => {
  return (
    <section className="py-20 md:py-32 relative">
      <div className="absolute inset-0" style={{ background: "var(--gradient-pink-glow)" }} />
      
      <motion.h2
        className="font-cursive text-3xl md:text-5xl text-center text-foreground glow-text mb-16 px-6"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        Our Love Story
      </motion.h2>

      <div className="flex gap-6 md:gap-8 overflow-x-auto px-6 md:px-12 pb-6 scrollbar-hide">
        {events.map((event, i) => (
          <TimelineCard key={i} event={event} index={i} />
        ))}
      </div>
    </section>
  );
};

export default TimelineSection;
