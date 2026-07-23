# Phase 1 — Student App Requirements

## Goal

Create a deployed React Native/Expo mobile app that a small group of Penn State students can use to track calories from current premade campus foods.

## 1. Authentication

- Registration is restricted to verified `@psu.edu` email addresses.
- Email verification is required before a student can use saved tracking features.
- Official Penn State single sign-on is not required for the MVP.
- A student can sign out and return to the same profile and history.

## 2. AI-Guided Calorie Setup

The AI conducts a conversational onboarding for calorie-target setup.

It collects the inputs required by the chosen calorie equation, including:

- Age
- Height
- Weight
- Sex input required by the selected equation
- Typical activity level
- Goal: weight loss, maintenance, or weight gain/bulking

Requirements:

- The AI asks follow-up questions when an answer is missing or ambiguous.
- Deterministic application code—not the language model—calculates the estimate.
- The formula and goal adjustment must be defined, versioned, and testable.
- The result is described as an estimate, not a prescription.
- The student sees the estimated maintenance calories and recommended daily target.
- The student can manually change the final target.
- The MVP is intended for healthy adults. It must direct users with situations outside the calculator's intended scope to appropriate professional guidance.
- The completed calorie target is saved to the profile.

## 3. Home / Today

The home screen represents what the student actually consumed today.

It shows:

- Current daily calorie target
- Calories consumed
- Calories remaining or amount over target
- A calorie progress wheel
- One chronological list of logged foods

The log does not use breakfast, lunch, dinner, or snack categories.

Each entry shows:

- Time added
- Food name
- Hall
- Food place
- Quantity in official servings
- Calories for the logged quantity

The student can edit quantity or remove an entry.

## 4. Food Discovery

### Global Search

- Search is available from the main food-discovery experience.
- It can match a food name exactly
- Results from different halls remain separate.
- Each result displays `Hall — Food Place` in secondary grey text.

Example:

```text
Nutella My Berry Acai Bowl
East — Bowls
```

### Find Foods

The browse hierarchy is:

```text
Hall → Food Place → Food Item
```

The first level lists East, South, North, West, and Pollock.

Food-place cards retain their hall label. Food cards retain both their hall and food-place labels.

### Coming Soon Locations

- Buffet and create-your-own locations remain visible in the hierarchy.
- They display a clear **Coming Soon** badge.
- They do not show selectable ingredients or foods.
- They do not provide an Add action.

## 5. Adding Food

- Premade foods use Penn State's official serving definition.
- Adding defaults to one serving.
- Plus and minus controls adjust whole serving multiples.
- Calories and available macros recalculate immediately.
- No manual ounces, grams, scales, or decimal serving entry is required for premade foods.
- Foods with missing or unverified nutrition cannot be added.

## 6. Recent Foods

- Store the last ten foods added by the student.
- Order them from most recent to least recent.
- Re-adding a recent food uses its currently verified nutrition when available.
- If the food is no longer in the active catalog, it must not be silently added as currently available.
- If schedule pressure requires a cut, Recent Foods may follow immediately after the first tester deployment.

## 7. Calendar and History

- A small date with the current date will be displayed at the top right of the apps home page (todays calories)
- Clicking it will bring up a large pop up that displayes a vertically scrollable monthly calendar.
- Each date contains a small calorie-progress wheel.
- The wheel represents calories consumed relative to the student's current target.
- The wheel remains white at or below the target.
- The wheel turns red when the target is exceeded.
- Tapping a date opens that day's chronological log.
- Students can add, edit, or remove entries on any past date.
- Future dates remain empty and cannot contain planned entries.
- If the student changes the calorie target, the new target is applied to all dates, including history.

## 8. Profile

The MVP profile includes:

- Verified Penn State email
- Current calorie target
- Ability to rerun or revisit calorie setup
- Manual target editing
- Logout

Preference learning, personalized food rankings, and saved allergy profiles belong to post-MVP work unless added after the core tracker is stable.

## 9. Allergy Information in the MVP

- Preserve official Penn State allergen information when available.
- Do not invent or infer missing allergens.
- The app must not claim a food is guaranteed allergy-safe.
- Personalized red warnings and saved-allergy behavior are post-MVP features.

## 10. Phase 1 Boundaries

Do not add the following to the initial student app:

- Generated meal plans
- Meal schedules or reminders
- Buffet serving calculations
- CYO ingredient builders
- Photo calorie estimation
- Macro targets or macro enforcement
- Social feeds or competitions
- Payments or subscriptions

