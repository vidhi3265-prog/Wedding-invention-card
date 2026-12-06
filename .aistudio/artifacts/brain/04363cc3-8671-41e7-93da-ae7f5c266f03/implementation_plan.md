# Remove Moments & Mandap Gallery Slide

A streamlined update removing the **Moments & Mandap Gallery** page and returning the invitation to a crisp 7-screen slide deck without unused navigation items or dead code.

---

### User Review & Critical Decisions

> [!NOTE]
> The request to remove the **Moments & Mandap Gallery** page is straightforward and requires no additional clarification.

- **Return to 7 Concise Screens**: Removing the Gallery screen compacts the flow to:
  1. Carved Palace Doors & Wax-Seal Gate
  2. Antique Kankotri Letter & Countdown
  3. Couple Portraits
  4. Seven Ceremonies Journey
  5. Venue, Stay & Directions
  6. RSVP & Organizer Dashboard
  7. Final Blessings & Fireworks Finale

---

### 1. Overview & Core Concept

- **What It Does**: Eliminates the standalone photo gallery slide, updates the top navigation bar and bottom progress dots from 8 steps to 7, and re-wires the Final Blessings RSVP shortcut to the updated slide index.
- **Key Value**: Keeps guests moving cleanly from the ceremony showcase directly to venue travel details and RSVP without extra steps.

---

### 2. User Experience & Visual Design

- **Navigation Updates**:
  - Remove the Gallery (`દર્શન` / `दर्शन` / `Gallery`) link from the top navigation bar across all three languages (`gu`, `hi`, `en`).
  - Update the bottom progress indicator strip to 7 steps (`1 / 7` through `7 / 7`).
- **Preserved Experience**: All existing animations (carved parting palace doors, golden fireworks on Gate & Finale, brass-tap & slide-chime SFX, 7 ceremony animations, and Organizer Dashboard) remain untouched.

---

### 3. Key Product Decisions & Trade-Offs

- **Clean Removal Over Hiding**:
  - *Chosen Approach*: Delete the gallery slide component and remove its translation/data entries rather than merely hiding the tab.
  - *Why*: Prevents dead code, keeps bundle size lean, and avoids stale slide indices in keyboard/swipe navigation.

---

### 4. Technical Architecture & Data Strategy *(Technical Reference)*

- **Architecture & Slide Flow**:
```text
┌──────────────┐   ┌──────────────┐   ┌──────────────┐   ┌──────────────┐
│ 1. Palace    │──▶│ 2. Kankotri  │──▶│ 3. Couple    │──▶│ 4. 7 Events  │
│    Doors     │   │    & Timer   │   │    Portraits │   │    Journey   │
└──────────────┘   └──────────────┘   └──────────────┘   └──────┬───────┘
                                                                │
┌──────────────┐   ┌──────────────┐   ┌──────────────┐          │
│ 7. Blessings │◀──│ 6. RSVP &    │◀──│ 5. Venue &   │◀─────────┘
│  + Fireworks │   │    Dashboard │   │    Travel    │
└──────────────┘   └──────────────┘   └──────────────┘
```

- **State & Index Mapping**:
  - Update `TOTAL_SLIDES` to `7`, adjust slide routing (`4 -> Venue`, `5 -> RSVP`, `6 -> Final Blessings`), and ensure `FinalBlessingsSlide`'s RSVP button navigates to slide `5`.
