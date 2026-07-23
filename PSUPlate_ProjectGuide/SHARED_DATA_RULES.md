# Shared Data Rules

## Purpose

These rules keep the student app and ingestion phase consistent without prescribing a full database schema.

## 1. Food Identity and Availability

A food's nutrition identity and its campus availability are related but distinct.

The system must be able to represent:

- A food and its official nutrition
- The hall where it is offered
- The food place where it is offered
- Whether that hall/place offering is currently active

The same concept may appear in multiple halls. Search results must preserve each hall and food-place context.

## 2. Current Catalog

- The visible catalog contains only foods found in the current observed menu scope.
- Unavailable foods remain stored for history and matching during later refreshes.
- Buffet and CYO places may be visible as Coming Soon without active food entries.

## 3. Nutrition Authority

- Official Penn State data is the source of truth.
- The language model must not invent serving sizes, calories, macros, or allergens.
- Foods without the minimum verified fields remain inactive.
- All user-facing calorie arithmetic is performed by deterministic code.

## 4. Historical Log Snapshots

Every log entry preserves the nutrition used when it was recorded.

If Penn State later changes a food from 400 to 450 calories:

- New log entries use 450.
- Existing historical entries remain 400.

Editing only the quantity of a historical entry should continue using that entry's retained nutrition snapshot unless the student intentionally replaces it with the current food record.

## 5. Calorie Target History

The student's current calorie target is applied across every calendar date. Changing the target recalculates the appearance of historical progress wheels but does not change historical food totals.

## 6. Serving Quantities

- One added unit equals one official Penn State serving.
- Quantity uses whole-number multiples for premade foods.
- Total calories equal calories per official serving multiplied by quantity.
- The UI must never require students to do this arithmetic themselves.

## 7. Dates and Time

- Food entries belong to a specific local calendar date.
- The display uses the student's relevant local time.
- Past dates remain editable.
- Future dates cannot contain tracker entries in the MVP.

## 8. Recent Foods

Recent Foods stores references to the last ten added foods, but current availability must be checked before re-adding one.

## 9. Privacy

Protect:

- Email identity
- Body measurements used during calorie onboarding
- Goal and calorie target
- Food history

Collect only what the MVP requires. Do not expose personal health or food-log details in developer notifications or feedback emails without explicit user choice.

