import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AnimatePresence, motion } from "framer-motion";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BottomNav } from "@/components/BottomNav";
import Home from "@/pages/home";
import Lessons from "@/pages/lessons";
import LessonPlayer from "@/pages/lesson-player";
import Stats from "@/pages/stats";
import AlphabetReference from "@/pages/alphabet-reference";
import Flashcards from "@/pages/flashcards";
import Numbers from "@/pages/numbers";
import Colors from "@/pages/colors";
import Phrases from "@/pages/phrases";
import Words from "@/pages/words";
import Days from "@/pages/days";
import Shapes from "@/pages/shapes";
import Opposites from "@/pages/opposites";
import Sentences from "@/pages/sentences";
import Quiz from "@/pages/quiz";
import LetterForms from "@/pages/letter-forms";
import Harakat from "@/pages/harakat";
import Madd from "@/pages/madd";
import Ligatures from "@/pages/ligatures";
import Shapes3D from "@/pages/shapes-3d";
import Animals from "@/pages/animals";
import Explore from "@/pages/explore";
import Body from "@/pages/body";
import Food from "@/pages/food";
import Family from "@/pages/family";
import Memory from "@/pages/memory";
import Pronouns from "@/pages/pronouns";
import Verbs from "@/pages/verbs";
import Emotions from "@/pages/emotions";
import Clothes from "@/pages/clothes";
import Weather from "@/pages/weather";
import Classroom from "@/pages/classroom";
import Transport from "@/pages/transport";
import Sports from "@/pages/sports";
import ListenGame from "@/pages/listen-game";
import SpellingGame from "@/pages/spelling-game";
import House from "@/pages/house";
import Professions from "@/pages/professions";
import Nature from "@/pages/nature";
import SpeedQuiz from "@/pages/speed-quiz";
import QuickReference from "@/pages/quick-reference";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1, staleTime: 30_000 },
  },
});

const pageVariants = {
  initial: { opacity: 0, y: 10 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -10 },
};
const pageTransition = { duration: 0.2 };

function AnimatedRoute({ component: Component }: { component: React.ComponentType<any> }) {
  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
      className="min-h-screen"
    >
      <Component />
    </motion.div>
  );
}

function Layout() {
  const [location] = useLocation();
  const hideNav = location.startsWith("/lessons/");

  return (
    <>
      <div className={hideNav ? "" : "pb-16"}>
        <AnimatePresence mode="wait">
          <Switch key={location}>
            <Route path="/">{() => <AnimatedRoute component={Home} />}</Route>
            <Route path="/lessons">{() => <AnimatedRoute component={Lessons} />}</Route>
            <Route path="/lessons/:lessonId">
              {(params) => (
                <motion.div initial="initial" animate="in" exit="out" variants={pageVariants} transition={pageTransition}>
                  <LessonPlayer lessonId={params.lessonId} />
                </motion.div>
              )}
            </Route>
            <Route path="/stats">{() => <AnimatedRoute component={Stats} />}</Route>
            <Route path="/alphabet">{() => <AnimatedRoute component={AlphabetReference} />}</Route>
            <Route path="/letter-forms">{() => <AnimatedRoute component={LetterForms} />}</Route>
            <Route path="/flashcards">{() => <AnimatedRoute component={Flashcards} />}</Route>
            <Route path="/numbers">{() => <AnimatedRoute component={Numbers} />}</Route>
            <Route path="/colors">{() => <AnimatedRoute component={Colors} />}</Route>
            <Route path="/phrases">{() => <AnimatedRoute component={Phrases} />}</Route>
            <Route path="/words">{() => <AnimatedRoute component={Words} />}</Route>
            <Route path="/days">{() => <AnimatedRoute component={Days} />}</Route>
            <Route path="/shapes">{() => <AnimatedRoute component={Shapes} />}</Route>
            <Route path="/opposites">{() => <AnimatedRoute component={Opposites} />}</Route>
            <Route path="/sentences">{() => <AnimatedRoute component={Sentences} />}</Route>
            <Route path="/quiz">{() => <AnimatedRoute component={Quiz} />}</Route>
            <Route path="/harakat">{() => <AnimatedRoute component={Harakat} />}</Route>
            <Route path="/madd">{() => <AnimatedRoute component={Madd} />}</Route>
            <Route path="/ligatures">{() => <AnimatedRoute component={Ligatures} />}</Route>
            <Route path="/shapes-3d">{() => <AnimatedRoute component={Shapes3D} />}</Route>
            <Route path="/animals">{() => <AnimatedRoute component={Animals} />}</Route>
            <Route path="/explore">{() => <AnimatedRoute component={Explore} />}</Route>
            <Route path="/body">{() => <AnimatedRoute component={Body} />}</Route>
            <Route path="/food">{() => <AnimatedRoute component={Food} />}</Route>
            <Route path="/family">{() => <AnimatedRoute component={Family} />}</Route>
            <Route path="/memory">{() => <AnimatedRoute component={Memory} />}</Route>
            <Route path="/pronouns">{() => <AnimatedRoute component={Pronouns} />}</Route>
            <Route path="/verbs">{() => <AnimatedRoute component={Verbs} />}</Route>
            <Route path="/emotions">{() => <AnimatedRoute component={Emotions} />}</Route>
            <Route path="/clothes">{() => <AnimatedRoute component={Clothes} />}</Route>
            <Route path="/weather">{() => <AnimatedRoute component={Weather} />}</Route>
            <Route path="/classroom">{() => <AnimatedRoute component={Classroom} />}</Route>
            <Route path="/transport">{() => <AnimatedRoute component={Transport} />}</Route>
            <Route path="/sports">{() => <AnimatedRoute component={Sports} />}</Route>
            <Route path="/listen-game">{() => <AnimatedRoute component={ListenGame} />}</Route>
            <Route path="/spelling-game">{() => <AnimatedRoute component={SpellingGame} />}</Route>
            <Route path="/house">{() => <AnimatedRoute component={House} />}</Route>
            <Route path="/professions">{() => <AnimatedRoute component={Professions} />}</Route>
            <Route path="/nature">{() => <AnimatedRoute component={Nature} />}</Route>
            <Route path="/speed-quiz">{() => <AnimatedRoute component={SpeedQuiz} />}</Route>
            <Route path="/quick-reference">{() => <AnimatedRoute component={QuickReference} />}</Route>
            <Route>{() => <AnimatedRoute component={NotFound} />}</Route>
          </Switch>
        </AnimatePresence>
      </div>
      {!hideNav && <BottomNav />}
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Layout />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
