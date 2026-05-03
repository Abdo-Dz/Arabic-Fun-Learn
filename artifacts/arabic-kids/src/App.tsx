import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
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
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1, staleTime: 30_000 },
  },
});

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/lessons" component={Lessons} />
      <Route path="/lessons/:lessonId">
        {(params) => <LessonPlayer lessonId={params.lessonId} />}
      </Route>
      <Route path="/stats" component={Stats} />
      <Route path="/alphabet" component={AlphabetReference} />
      <Route path="/flashcards" component={Flashcards} />
      <Route path="/numbers" component={Numbers} />
      <Route path="/colors" component={Colors} />
      <Route path="/phrases" component={Phrases} />
      <Route path="/words" component={Words} />
      <Route path="/days" component={Days} />
      <Route path="/shapes" component={Shapes} />
      <Route path="/opposites" component={Opposites} />
      <Route path="/sentences" component={Sentences} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
