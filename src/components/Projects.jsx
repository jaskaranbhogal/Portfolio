import ScrollReveal from "./ScrollReveal.jsx"

import ProjectCard from "./ProjectCard.jsx"

import driveralert1 from "../assets/projects/driveralert-dashboard.webp"
import driveralert2 from "../assets/projects/driveralert-drowsiness-warning.webp"
import driveralert3 from "../assets/projects/driveralert-calibration.webp"
import driveralert4 from "../assets/projects/driveralert-analytics.webp"

import arcade1 from "../assets/projects/arcade-login.webp"
import arcade2 from "../assets/projects/arcade-home.webp"
import arcade3 from "../assets/projects/arcade-pong.webp"
import arcade4 from "../assets/projects/arcade-pacman.webp"
import arcade5 from "../assets/projects/arcade-tetris.webp"
import arcade6 from "../assets/projects/arcade-snake.webp"
import arcade7 from "../assets/projects/arcade-space-invaders.webp"
import arcade8 from "../assets/projects/arcade-blackjack.webp"
import arcade9 from "../assets/projects/arcade-breakout.webp"
import arcade10 from "../assets/projects/arcade-bomberman.webp"
import arcade11 from "../assets/projects/arcade-dig-dug.webp"
import arcade12 from "../assets/projects/arcade-sample-home.png"
import arcade13 from "../assets/projects/arcade-sample-home-summary-and-recent-activity.png"
import arcade14 from "../assets/projects/arcade-sample-leaderboards.png"
import arcade15 from "../assets/projects/arcade-sample-profile.png"
import arcade16 from "../assets/projects/arcade-sample-statistics.png"
import arcade17 from "../assets/projects/arcade-sample-statistics-match-history.png"

import leaseguard1 from "../assets/projects/leaseguard-desktop-home.webp"
import leaseguard2 from "../assets/projects/leaseguard-desktop-properties.webp"
import leaseguard3 from "../assets/projects/leaseguard-desktop-maintenance.webp"
import leaseguard4 from "../assets/projects/leaseguard-desktop-history.webp"
import leaseguard5 from "../assets/projects/leaseguard-desktop-comparison.webp"
import leaseguard6 from "../assets/projects/leaseguard-desktop-notifications.webp"
import leaseguard7 from "../assets/projects/leaseguard-mobile-home.webp"
import leaseguard8 from "../assets/projects/leaseguard-mobile-inspection.webp"
import leaseguard9 from "../assets/projects/leaseguard-mobile-history.webp"
import leaseguard10 from "../assets/projects/leaseguard-mobile-baseline.webp"
import soundsight1 from "../assets/projects/1791860363558.jpeg"
import soundsight2 from "../assets/projects/1791860363526.jpeg"
import soundsight3 from "../assets/projects/1791860363564.jpeg"
import soundsight4 from "../assets/projects/1791860363586.jpeg"

import receiptify1 from "../assets/projects/receiptify1.png"
import receiptify2 from "../assets/projects/receiptify2.png"
import receiptify3 from "../assets/projects/receiptify3.png"
import receiptify4 from "../assets/projects/receiptify4.png"
import receiptify5 from "../assets/projects/receiptify5.png"

import campusdash1 from "../assets/projects/campusdash1.png"
import campusdash2 from "../assets/projects/campusdash2.png"
import campusdash3 from "../assets/projects/campusdash3.png"
import campusdash4 from "../assets/projects/campusdash4.png"
import campusdash5 from "../assets/projects/campusdash5.png"

import docdiscovery1 from "../assets/projects/docdiscovery1.png"
import docdiscovery2 from "../assets/projects/docdiscovery2.png"
import docdiscovery3 from "../assets/projects/docdiscovery3.png"
import docdiscovery4 from "../assets/projects/docdiscovery4.png"

function Projects() {
  const projects = [
    {
      "title": "LeaseGuard",
      "description": "Full-stack property management application for web, iOS, and Android with guided inspections, maintenance requests, role-specific workflows, Gemini vision analysis, private Cloudinary storage, Firebase authentication, and MongoDB-backed Django APIs.",
      "tech": [
        "React Native",
        "TypeScript",
        "Python",
        "Django",
        "MongoDB",
        "Firebase",
        "Gemini",
        "Cloudinary"
      ],
      "images": [leaseguard1, leaseguard2, leaseguard3, leaseguard4, leaseguard5, leaseguard6, leaseguard7, leaseguard8, leaseguard9, leaseguard10],
      "imageCaptions": ["Desktop · Landlord dashboard","Desktop · Properties and map","Desktop · Nearby professionals","Desktop · Condition history","Desktop · Photo comparison","Desktop · Notifications","Mobile · Tenant dashboard","Mobile · Guided inspection","Mobile · Unit history","Mobile · Move-in baseline"],
      "github": "https://github.com/jaskaranbhogal/LeaseGuard"
    },
    {
      "title": "SoundSight",
      "description": "Hearing-assistance progressive web app for Deaf and hard-of-hearing users, combining real-time captions with Deepgram Nova-3, environmental sound alerts through TensorFlow YAMNet and FastAPI, and text-to-speech.",
      "tech": [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "FastAPI",
        "TensorFlow",
        "YAMNet",
        "Deepgram",
        "ElevenLabs"
      ],
      "images": [soundsight1, soundsight2, soundsight3, soundsight4],
      "imageCaptions": ["Main page","Recent activity","Live captions","Text-to-speech"],
      "github": "https://github.com/jaskaranbhogal/SoundSight"
    },
    {
      "title": "DriverAlert",
      "description": "A local Java desktop research prototype for real-time monitoring of observable driver drowsiness and inattention indicators, co-developed for CSC311 Advanced Programming.",
      "bullets": [
        "Integrated OpenCV, YuNet and Face Mesh V2 through local ONNX inference, with a Haar/LBF fallback for facial landmark tracking on webcam and recorded video.",
        "Implemented calibrated eye and mouth aspect ratios (EAR/MAR), prolonged eye-closure warnings, potential yawn detection, head pose and gaze monitoring.",
        "Built live JavaFX analytics with PERCLOS, blink metrics, fatigue-indicator scoring and configurable audible warnings.",
        "Supported local session history, event timelines, session comparisons and CSV, JSON and HTML exports without storing camera footage."
      ],
      "tech": ["Java", "JavaFX", "OpenCV", "JavaCV", "ONNX Runtime", "Maven", "JUnit"],
      "images": [driveralert1, driveralert2, driveralert3, driveralert4],
      "imageCaptions": ["Live monitoring dashboard", "Prolonged eye-closure warning", "Calibration and settings", "Real-time analytics"],
      "github": "https://github.com/jaskaranbhogal/DriverAlert",
      "demo": "https://youtu.be/pmUFbyzfmEA"
    },
    {
      "title": "Arcade Frenzy",
      "description": "JavaFX desktop arcade platform with nine games, player accounts, high scores and statistics. Co-developed Pong and Pac-Man, including collision physics, AI opponents, ghost pathfinding and maze progression. A Spring Boot REST backend with Azure SQL persists player data and scores over HTTPS.",
      "tech": [
        "Java",
        "JavaFX",
        "Spring Boot",
        "Azure SQL",
        "Maven",
        "JUnit"
      ],
      "images": [arcade1, arcade2, arcade3, arcade4, arcade5, arcade6, arcade7, arcade8, arcade9, arcade10, arcade11, arcade12, arcade13, arcade14, arcade15, arcade16, arcade17],
      "imageCaptions": ["Player login","Game library","Pong · Mode selection","Pac-Man · Mode selection","Tetris · Gameplay","Snake · Main menu","Space Invaders · Main menu","Blackjack · Mode selection","Breakout · Gameplay","Bomberman · Gameplay","Dig Dug · Gameplay","Sample data · Home","Sample data · Summary and recent activity","Sample data · Leaderboards","Sample data · Player profile","Sample data · Statistics","Sample data · Match history"],
      "github": "https://github.com/jaskaranbhogal/ArcadeFrenzy"
    },

    {
      title: "Receiptify",

      description:
        "AI-powered receipt management system. Authenticated users upload their receipts which gets parsed by Gemini 2.5 Flash, and automatically added to it's categorized folder. Users can search for receipts and download them at any time. Users are provided with a financial dashboard which has data visualizations and AI generated financial advise based on 30-day spending.",

      tech: [
        "React",
        "Tailwind CSS",
        "Supabase",
        "Gemini API",
      ],

      images: [
        receiptify1,
        receiptify2,
        receiptify3,
        receiptify4,
        receiptify5,
      ],

      github: "https://github.com/alfredscyriac/Receiptify",
      demo: "https://vimeo.com/1128622933?fl=pl&fe=vl",
      live: "https://receiptify-khaki.vercel.app/",
    },

    {
      title: "CampusDash",

      description:
        "Full-Stack campus food delivery platform connecting students with peer dashers, featuring authentication, real-time order tracking, and interactive campus maps.",

      tech: [
        "JavaScript",
        "Firebase",
        "Firestore",
        "OpenStreetMap",
        "Leaflet.js",
      ],

      images: [
        campusdash1,
        campusdash2,
        campusdash3,
        campusdash4,
        campusdash5,
      ],

      github: "https://github.com/DilverSingh23/campus-dash",
      demo: null,
      live: "https://campus-dash.vercel.app/",
    },

    {
      title: "Doc Discovery",

      description:
        "Doctor-matching platform that helps users find doctors based on specialty, insurance, and symptoms through an interactive user-focused interface.",

      tech: [
        "JavaScript",
        "HTML/CSS",
        "Google Apps Script",
        "BetterDoctor API",
      ],

      images: [
        docdiscovery1,
        docdiscovery2,
        docdiscovery3,
        docdiscovery4,
      ],

      github: "https://github.com/DilverSingh23/hackknight",
      demo: "https://www.youtube.com/watch?v=2buKjjW0kuM",
      live: null,
    },
  ]

  return (
    <section id="projects" className="px-8 py-24">
      <div className="mx-auto max-w-7xl">

        <h2 className="text-4xl font-bold md:text-5xl">
          Projects
        </h2>

        <div className="mt-16 space-y-16">
          {projects.map((project, index) => (
            <ScrollReveal
              key={project.title}
              delay={index*0.08}
            >
                <ProjectCard project={project} />
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Projects