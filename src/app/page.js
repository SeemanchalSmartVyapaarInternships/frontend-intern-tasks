"use client";

import { useState } from "react";

import Navbar from "@/components/ui/Navbar";
import Sidebar from "@/components/ui/Sidebar";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Badge from "@/components/ui/Badge";
import Alert from "@/components/ui/Alert";
import Modal from "@/components/ui/Modal";

export default function Home() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-white transition-colors dark:bg-zinc-950">
        <div className="mx-auto max-w-7xl p-8">
          {/* Hero Section */}
          <div className="py-16 text-center">
            <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1 text-sm text-blue-500">
              Reusable Component Library
            </span>

            <h1 className="mt-8 text-6xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
              Build Beautiful
              <br />
              UI Faster
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
              A modern reusable UI component system built with Next.js,
              Tailwind CSS and Context API supporting dark/light themes.
            </p>

            <div className="mt-10 flex justify-center gap-5">
              <Button
                onClick={() =>
                  document
                    .getElementById("buttons")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Get Started
              </Button>

              <Button
                variant="outline"
                onClick={() =>
                  document
                    .getElementById("cards")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Documentation
              </Button>
            </div>
          </div>

          {/* Component Showcase */}
          <div className="mt-16 grid gap-8 lg:grid-cols-2">
            {/* Buttons */}
            <section id="buttons">
              <h2 className="mb-6 text-2xl font-bold text-zinc-900 dark:text-white">
                Buttons
              </h2>

              <Card
                title="Button Variants"
                description="Different button styles available in the component library."
              >
                <div className="flex flex-wrap gap-4">
                  <Button>Primary</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="danger">Danger</Button>
                </div>
              </Card>
            </section>

            {/* Cards */}
            <section id="cards">
              <h2 className="mb-6 text-2xl font-bold text-zinc-900 dark:text-white">
                Card
              </h2>

              <Card
                title="Reusable Card"
                description="This card component can be reused across your application."
              >
                <Button>Get Started</Button>
              </Card>
            </section>

            {/* Inputs */}
            <section id="inputs">
              <h2 className="mb-6 text-2xl font-bold text-zinc-900 dark:text-white">
                Inputs
              </h2>

              <Card
                title="Form Inputs"
                description="Accessible and reusable input fields."
              >
                <div className="space-y-6">
                  <Input
                    label="Email"
                    placeholder="Enter your email"
                  />

                  <Input
                    label="Password"
                    placeholder="Enter your password"
                    error="Password is required"
                  />

                  <Input
                    label="Disabled Input"
                    placeholder="Disabled"
                    disabled
                  />
                </div>
              </Card>
            </section>

            {/* Badges */}
            <section id="badges">
              <h2 className="mb-6 text-2xl font-bold text-zinc-900 dark:text-white">
                Badges
              </h2>

              <Card
                title="Status Badges"
                description="Badge components for labels and statuses."
              >
                <div className="flex flex-wrap gap-4">
                  <Badge>New</Badge>
                  <Badge variant="success">Success</Badge>
                  <Badge variant="warning">Warning</Badge>
                  <Badge variant="danger">Danger</Badge>
                </div>
              </Card>
            </section>
          </div>

          {/* Alerts */}
          <section id="alerts" className="mt-16">
            <h2 className="mb-6 text-2xl font-bold text-zinc-900 dark:text-white">
              Alerts
            </h2>

            <Card
              title="Alert Components"
              description="Display contextual feedback messages."
            >
              <div className="space-y-4">
                <Alert>Information Alert</Alert>

                <Alert variant="success">
                  Successfully saved!
                </Alert>

                <Alert variant="warning">
                  Warning! Check your input.
                </Alert>

                <Alert variant="danger">
                  Something went wrong.
                </Alert>
              </div>
            </Card>
          </section>

          {/* Modal */}
          <section id="modal" className="mt-16">
            <h2 className="mb-6 text-2xl font-bold text-zinc-900 dark:text-white">
              Modal
            </h2>

            <Card
              title="Modal Component"
              description="Reusable modal dialog for confirmations and forms."
            >
              <Button onClick={() => setOpen(true)}>
                Open Modal
              </Button>

              <Modal
                open={open}
                onClose={() => setOpen(false)}
                title="Reusable Modal"
              >
                <p className="text-zinc-600 dark:text-zinc-400">
                  This is a reusable modal component that can be used anywhere
                  in your application.
                </p>
              </Modal>
            </Card>
          </section>

          {/* Sidebar */}
          <section id="sidebar" className="mt-16">
            <h2 className="mb-6 text-2xl font-bold text-zinc-900 dark:text-white">
              Sidebar
            </h2>

            <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
              <Sidebar />

              <Card
                title="Sidebar Demo"
                description="The sidebar can be reused as a navigation component."
              >
                <Button>Explore</Button>
              </Card>
            </div>
          </section>

          {/* Footer */}
          <footer className="mt-32 border-t border-zinc-200 py-10 text-center text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
            Built with ❤️ using <span className="font-semibold">Next.js</span>,
            <span className="font-semibold"> Tailwind CSS</span> and
            <span className="font-semibold"> Context API</span>.
          </footer>
        </div>
      </main>
    </>
  );
}