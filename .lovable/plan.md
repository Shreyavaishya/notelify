

# MindFlow — Emotionally-Aware Productivity App

A calm, premium productivity experience combining journaling, habit tracking, and task management in one beautiful interface.

---

## Phase 1: Foundation & Design System

Set up the core visual identity — calm color palette (cream, beige, soft purple, pastel blue, sage green), Inter font, glassmorphism card components, soft shadows, rounded corners, and subtle gradients. Implement light/dark mode theming with mood-based background gradient support. Build the responsive sidebar navigation (Dashboard, Journal, Tasks, Habits, Calendar, Insights, Settings) with smooth transitions and icons.

---

## Phase 2: Dashboard (Home Screen)

Build the main landing experience:
- Time-aware greeting ("Good morning", "Good evening")
- Today's date display
- Mood selector (emoji-based)
- Quick stats cards (tasks completed, habit streak, journal count)
- Today's tasks preview section
- Habit progress rings
- Motivational quote section with rotating quotes
- Floating action button for quick-add (task, journal, habit)

---

## Phase 3: Task Manager

Full to-do system with:
- Add, edit, delete tasks with priority levels (low/medium/high) and due dates
- Drag-and-drop reordering
- Completion animations
- Filter views: Today, Upcoming, Completed
- All data persisted to localStorage

---

## Phase 4: Daily Journal

Rich journaling experience:
- Text writing area with mood selection and tags per entry
- Save, edit, and browse entries in a timeline view
- Search functionality across entries
- Static AI writing prompt suggestions
- Focus Mode: full-screen distraction-free writing with soft background gradient and calm animation

---

## Phase 5: Habit Tracker

- Create habits with customizable icons
- Daily check-in system
- Streak counter with celebration animations at milestones
- Progress visualization (circular progress rings and/or calendar heatmap)
- localStorage persistence

---

## Phase 6: Calendar & Timeline

- Monthly calendar view
- Unified display of tasks, habits, and journal entries on each day
- Click any day to see a detail panel with that day's activity

---

## Phase 7: Insights & Analytics

- Weekly productivity chart (tasks completed over time)
- Mood trends chart
- Habit completion rate visualization
- Clean, minimal analytics cards using Recharts

---

## Phase 8: Settings & Extra Features

**Settings:**
- Theme toggle (light/dark)
- Accent color picker
- Sound toggle
- Reset all data option

**Extra features:**
- Ambient sounds player (rain, cafe, nature) with toggle controls
- Pomodoro timer widget
- Motivational quotes generator

---

## Data & Architecture

- All data stored locally using localStorage with structured state management via React hooks/context
- Component-based architecture with clean separation of concerns
- Smooth animations throughout using CSS transitions and keyframe animations
- Fully responsive for mobile and desktop

