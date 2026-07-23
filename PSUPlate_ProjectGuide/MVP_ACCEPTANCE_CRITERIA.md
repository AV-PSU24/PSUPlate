# MVP Acceptance Criteria

## Purpose

The MVP is functional only when both the student experience and the live-data workflow work together reliably.

## Phase 1 — Student App

### Authentication

- A non-PSU email cannot complete registration.
- A verified `@psu.edu` student can sign in, sign out, and return to saved data.
- For now, a email with "@psu.edu" with suffice until permissons to use offical PSU microsoft authentificaion is given

### Calorie Setup

- AI collects every required calculator input.
- Ambiguous or missing inputs trigger clarification.
- Deterministic code returns the same result for the same inputs.
- The student sees maintenance and goal-target estimates.
- The student can override and save the target.

### Food Discovery

- Students can search by food or food-place name.
- Students can browse Hall → Food Place → Food.
- Duplicate concepts in different halls remain clearly labeled.
- Buffet and CYO places display Coming Soon and cannot add food.
- Foods missing required nutrition are unavailable.

### Tracking

- Adding one serving increases today's calories by the correct amount.
- Plus/minus quantity controls recalculate accurately.
- Editing or removing an entry updates totals immediately.
- The chronological log does not require meal categories.
- Consumed and remaining calories are correct.

### Calendar

- Every past date can be opened and edited.
- Future dates cannot receive tracker entries.
- Each date's wheel reflects total calories against the current target.
- At or below target is white; over target is red.
- Changing the target updates historical wheel comparisons without changing logged calories.

## Phase 2 — Live Data

- The system can observe the current Penn State menu without manual food entry.
- It can retrieve nutrition for eligible premade foods.
- New verified foods are added automatically.
- Existing foods are reused instead of duplicated unnecessarily.
- Foods absent from the new menu become unavailable but are not deleted.
- Missing or invalid nutrition is excluded.
- A source or parse failure does not erase the active catalog silently.
- A readable refresh summary identifies additions, changes, exclusions, and failures.
- Historical log calories do not change after a catalog update.

## Tester-Ready Standard

Before inviting friends:

- The app is deployed and installable or accessible through the chosen Expo distribution method.
- Live data is present for the supported halls and premade locations.
- Core arithmetic tests pass.
- At least one complete flow works on both an iPhone and an Android device or simulator:
  - Register
  - Complete calorie setup
  - Find a food
  - Add and edit servings
  - Review today
  - Open and edit a past day
- Known missing locations and foods are labeled rather than silently failing.

## Initial Tester Outcomes

Later testing should determine:

- Whether students consider the nutrition data accurate
- Whether the app reduces effort compared with Penn State's website
- How quickly a student can find and log a campus food
- What students request or report through written feedback

