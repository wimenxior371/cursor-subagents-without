# Mini Bali Trip Planner — Project Specification

## 1. Purpose

Build a small Next.js web application that helps a traveler create a simple Bali day plan. The user chooses an area, travel style, and trip length. The app then displays a recommended itinerary with a few stops, estimated timing, and a simple option to save the plan locally.

The project is intentionally small. It should be easy to implement, easy to review, and useful for comparing different implementation approaches.

## 2. Product Goal

Create a clear, responsive, single-page trip-planning experience that demonstrates:

- basic product thinking
- clean UI structure
- simple deterministic recommendation logic
- good React/Next.js organization
- basic persistence
- meaningful tests
- concise developer documentation

## 3. Target User

A traveler planning a simple day in Bali who wants a quick suggestion without creating an account or entering many details.

## 4. Core User Story

As a traveler, I want to select where I am staying, my preferred travel style, and how much time I have, so that I can quickly receive a simple suggested itinerary for the day.

## 5. Technology Requirements

Use the following baseline stack:

- Next.js, preferably App Router
- React
- TypeScript
- CSS Modules, Tailwind CSS, or another simple styling approach
- Local browser storage for saved plans
- A basic test setup, such as Vitest, Jest, React Testing Library, or Playwright

The app does not need a backend, database, authentication, external API, map provider, or payment integration.

## 6. Functional Requirements

### 6.1 Trip Input Form

The page must include a form with these inputs:

#### Area

Supported values:

- Sanur
- Ubud
- Seminyak
- Munduk

#### Travel Style

Supported values:

- Relaxed
- Family
- Adventure

#### Day Length

Supported values:

- Half day
- Full day

### 6.2 Generate Itinerary

After the user selects all required values and clicks a generate button, the app should display a suggested itinerary.

The itinerary must include:

- title
- short summary
- 3 to 5 stops
- estimated time for each stop
- short description for each stop
- practical note, such as transport, walking, food, weather, or packing advice

The recommendation can be deterministic. It does not need to use artificial intelligence or external APIs.

### 6.3 Save Plan

The user must be able to save the currently displayed plan.

Minimum acceptable behavior:

- save the plan to localStorage
- show a visible confirmation after saving
- show the most recently saved plan when the page is reloaded, or provide a simple “saved plan” section

### 6.4 Empty and Initial States

The app should have a clear initial state before an itinerary is generated.

The user should understand:

- what the app does
- what selections are required
- how to generate a plan

### 6.5 Validation

The app should prevent itinerary generation until all required selections are made.

Acceptable validation approaches:

- disable the generate button until the form is complete
- show inline validation messages
- show a clear message after an incomplete submit attempt

### 6.6 Responsive Design

The app must work reasonably on:

- mobile width around 375px
- tablet width around 768px
- desktop width around 1280px

A single-column layout is acceptable on mobile. Desktop may use a two-column layout with the form on one side and the itinerary on the other.

## 7. Suggested Page Structure

A simple structure is enough:

1. Header
   - app name
   - short one-sentence value proposition

2. Planner form
   - area selector
   - travel style selector
   - day length selector
   - generate button

3. Result section
   - itinerary title
   - itinerary summary
   - list of stops
   - practical note
   - save button

4. Saved plan section
   - most recently saved plan
   - optional clear button

## 8. Suggested Data Model

The implementation can keep static itinerary data in a local file.

Example TypeScript shape:

```ts
type Area = 'sanur' | 'ubud' | 'seminyak' | 'munduk';
type TravelStyle = 'relaxed' | 'family' | 'adventure';
type DayLength = 'half-day' | 'full-day';

type TripInput = {
  area: Area;
  travelStyle: TravelStyle;
  dayLength: DayLength;
};

type ItineraryStop = {
  name: string;
  estimatedTime: string;
  description: string;
};

type Itinerary = {
  id: string;
  title: string;
  summary: string;
  stops: ItineraryStop[];
  practicalNote: string;
};
```

## 9. Recommendation Logic

The recommendation logic should be simple and easy to test.

Minimum requirement:

- given `area`, `travelStyle`, and `dayLength`, return one matching itinerary

Acceptable implementation options:

- static lookup table
- small rule-based function
- fallback itinerary if an exact match is missing

The logic should be separated from the UI so it can be tested independently.

## 10. Example Itinerary Content

The exact content may vary, but it should be realistic and readable.

Example for Ubud, relaxed, full day:

- Morning rice terrace walk
- Coffee or local breakfast stop
- Ubud Palace or Saraswati Temple
- Lunch near central Ubud
- Late afternoon spa or calm viewpoint

Example for Sanur, family, half day:

- Beach promenade walk
- Shaded cafe or breakfast stop
- Gentle beach activity
- Ice cream or early lunch stop

## 11. Non-Functional Requirements

### 11.1 Code Quality

The code should be:

- readable
- typed with TypeScript
- split into small components where useful
- free of unnecessary global state
- easy to extend with more areas or styles

### 11.2 Accessibility

The app should include:

- semantic form labels
- keyboard-accessible controls
- visible focus states
- sufficient color contrast
- clear button labels

### 11.3 Performance

The app should be lightweight.

Avoid unnecessary dependencies. Do not add a large UI framework unless it clearly improves the result.

### 11.4 Privacy

No user account is required. No data should be sent to a server. Saved plans should stay in the browser through localStorage.

## 12. Testing Requirements

Add a small but meaningful test suite.

Minimum expected tests:

1. Recommendation logic returns an itinerary for a complete valid input.
2. Recommendation logic returns a safe fallback or clear result for unsupported input.
3. The form prevents generation when required fields are missing.
4. A generated itinerary displays the expected title and stops.
5. Saving a plan writes to localStorage or updates the saved-plan UI.

End-to-end tests are optional but welcome.

## 13. README Requirements

The repository should include a README with:

- project summary
- tech stack
- setup instructions
- development command
- test command
- short explanation of itinerary logic
- known limitations or future improvements

## 14. Acceptance Criteria

The project is complete when:

- the app runs locally with one documented command
- the user can select area, travel style, and day length
- the user can generate an itinerary
- the itinerary shows 3 to 5 stops with estimated timing and descriptions
- the user can save a displayed plan
- saved plan behavior survives page reload or is clearly represented in the UI
- incomplete form input is handled clearly
- the UI is usable on mobile and desktop
- the recommendation logic is separated enough to test
- the project includes meaningful tests
- the README explains how to run and test the project

## 15. Out of Scope

Do not include:

- login or user accounts
- database
- external travel APIs
- map integration
- payments
- admin panel
- multi-language support
- real booking flow
- complex itinerary optimization

## 16. Optional Stretch Ideas

Only add these after the core requirements are complete:

- clear saved plan button
- shareable text summary
- dark mode
- print-friendly itinerary
- simple weather reminder text
- more Bali areas
- more travel styles
- basic Playwright smoke test
