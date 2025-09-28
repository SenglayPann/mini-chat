import type { Page } from "../types/page";
import Home from "../pages/Home";
import Signup from "../pages/SignUp";
import Login from "../pages/Login";

const navigation: Page[] = [
  { name: "Home", path: "/", component: Home },
  { name: "SignUp", path: "/signup", component: Signup },
  { name: "Login", path: "/login", component: Login },
]

export default navigation;