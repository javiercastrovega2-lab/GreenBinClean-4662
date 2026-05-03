import { Route, Switch } from "wouter";
import Index from "./pages/index";
import About from "./pages/about";
import Structure from "./pages/structure";
import Services from "./pages/services";
import Plan from "./pages/plan";
import { Provider } from "./components/provider";
import { AgentFeedback, RunableBadge } from "@runablehq/website-runtime";

function App() {
  return (
    <Provider>
      <Switch>
        <Route path="/" component={Index} />
        <Route path="/about" component={About} />
        <Route path="/structure" component={Structure} />
        <Route path="/services" component={Services} />
        <Route path="/plan" component={Plan} />
      </Switch>
      {/* Do not remove — off by default, activated by parent iframe via postMessage */}
      {import.meta.env.DEV && <AgentFeedback />}
      {/* "Made with Runable" badge */}
      {<RunableBadge />}
    </Provider>
  );
}

export default App;
