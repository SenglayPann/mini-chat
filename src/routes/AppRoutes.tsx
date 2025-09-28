import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import navigation from "../constants/navigation";

function AppRoutes() {
  return (
    <Router>
      <Routes>
        {navigation.map((page) => (
          <Route key={page.name} path={page.path} Component={page.component} />
        ))}
      </Routes>
    </Router>
  );
}

export default AppRoutes;
