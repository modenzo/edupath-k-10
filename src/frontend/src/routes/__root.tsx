import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import {
  Outlet,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { motion } from "motion/react";
import { AboutPage } from "./about";
import { ClassesPage } from "./classes";
import { ContactPage } from "./contact";
import { HomePage } from "./index";
import { LoginPage } from "./login";
import { NotesPage } from "./notes";
import { QuizPage } from "./quiz";
import { SubjectsPage } from "./subjects";
import { VideosPage } from "./videos";

// Root with full layout (Navbar + Footer)
const RootComponent = () => (
  <div className="min-h-screen flex flex-col bg-background">
    <Navbar />
    <motion.main
      key="main"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="flex-1 pt-16"
    >
      <Outlet />
    </motion.main>
    <Footer />
  </div>
);

// Auth layout — no Navbar/Footer, just the outlet
const AuthLayout = () => (
  <div className="min-h-screen bg-background">
    <Outlet />
  </div>
);

const rootRoute = createRootRoute({ component: RootComponent });

// Auth sub-route that overrides the root layout
const authLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "auth",
  component: AuthLayout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});
const classesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/classes",
  component: ClassesPage,
});
const subjectsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/subjects",
  component: SubjectsPage,
});
const notesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/notes",
  component: NotesPage,
});
const videosRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/videos",
  component: VideosPage,
});
const quizRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/quiz",
  component: QuizPage,
});
const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about",
  component: AboutPage,
});
const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/contact",
  component: ContactPage,
});
const loginRoute = createRoute({
  getParentRoute: () => authLayoutRoute,
  path: "/login",
  component: LoginPage,
});

export const routeTree = rootRoute.addChildren([
  indexRoute,
  classesRoute,
  subjectsRoute,
  notesRoute,
  videosRoute,
  quizRoute,
  aboutRoute,
  contactRoute,
  authLayoutRoute.addChildren([loginRoute]),
]);
