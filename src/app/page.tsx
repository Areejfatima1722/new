"use client";

import { useState } from "react";

// Navbar Component
function Navbar({ setPage }: { setPage: (page: string) => void }) {
  return (
    <nav className="flex justify-between p-4 bg-black text-white">
      <h1 className="font-bold text-xl">My Project</h1>
      <div className="space-x-4">
        <button onClick={() => setPage("home")}>Home</button>
        <button onClick={() => setPage("about")}>About</button>
        <button onClick={() => setPage("contact")}>Contact</button>
      </div>
    </nav>
  );
}

// Hero Section
function Hero() {
  return (
    <div
      className="h-[70vh] flex flex-col justify-center items-center text-white bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e')",
      }}
    >
      <h1 className="text-4xl font-bold">Welcome to My Website</h1>
      <p className="mt-4">This is Hero Section</p>
    </div>
  );
}

// Home Page
function Home() {
  return (
    <div>
      <Hero />
      <div className="p-6 text-center">
        <h2 className="text-2xl font-bold">Home Page</h2>
        <p>This is home page content</p>
        <img
          src="https://images.unsplash.com/photo-1519389950473-47ba0277781c"
          className="mx-auto mt-4 w-[300px]"
        />
      </div>
    </div>
  );
}

// About Page
function About() {
  return (
    <div className="p-6 text-center">
      <h2 className="text-2xl font-bold">About Page</h2>
      <p>This is about page content</p>
    </div>
  );
}

// Contact Page
function Contact() {
  return (
    <div className="p-6 text-center">
      <h2 className="text-2xl font-bold">Contact Page</h2>
      <p>Email: example@gmail.com</p>
    </div>
  );
}

// Footer
function Footer() {
  return (
    <footer className="bg-black text-white text-center p-4">
      © {new Date().getFullYear()} My Website
    </footer>
  );
}

// Main Page
export default function Page() {
  const [page, setPage] = useState("home");

  let content;

  if (page === "home") content = <Home />;
  else if (page === "about") content = <About />;
  else content = <Contact />;

  return (
    <div>
      <Navbar setPage={setPage} />
      {content}
      <Footer />
    </div>
  );
}