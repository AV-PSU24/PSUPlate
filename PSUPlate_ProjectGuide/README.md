# Penn State Calorie Tracker — MVP Project Guide

## Purpose

This folder is the shared context for building the initial MVP across separate chats and coding sessions. It defines what the product must do without prescribing a detailed code architecture.

The MVP is split into two phases:

1. **Phase 1 — Student App:** the mobile experience for calorie setup, finding Penn State food, logging servings, and reviewing progress.
2. **Phase 2 — Menu and Nutrition Ingestion:** the automated process that observes Penn State's public menu and nutrition pages, extracts verified food data, and keeps the app catalog current.

Both phases are required for the MVP. Phase 1 may initially use a small verified dataset while Phase 2 is being completed, but the deployed tester build must ultimately use live Penn State data.

## Product Statement

Penn State students need a fast way to track calories from campus food without researching multiple nutrition pages, weighing food in public, owning a kitchen scale, or following a strict meal plan.

The product is a Penn State-specific calorie tracker. It organizes around what a student actually eats, not what an ideal plan says they should eat.

## Initial Audience

- Penn State University Park students
- Students who eat primarily with campus meal-plan dollars
- Students who want to lose, maintain, or gain weight
- Initial private testers are the founder's friends

## Initial Dining Scope

- East
- South
- North
- West
- Pollock

Premade foods are functional in the MVP. Buffet and create-your-own locations appear as **Coming Soon** but do not contain selectable foods.

## Guiding Principles

1. Logging must be faster than researching Penn State's nutrition website.
2. Official Penn State nutrition information is the source of truth.
3. AI may guide a conversation, but deterministic code performs calorie calculations and totals.
4. Missing or unverified nutrition must never be guessed into the active catalog.
5. The MVP supports impulsive, real student behavior rather than requiring a strict meal schedule.
6. Requirements are specific; implementation choices remain flexible.
7. The documentation stays lean. Add a new document only when an area cannot be explained clearly in an existing one.

## Guide Map

- `PROJECT_VISION.md` — problem, product, users, and boundaries
- `PHASE_1_STUDENT_APP.md` — complete student-facing MVP requirements
- `PHASE_2_MENU_NUTRITION_INGESTION.md` — automated observation and parsing requirements
- `SHARED_DATA_RULES.md` — rules connecting ingestion, catalog, logs, and history
- `MVP_ACCEPTANCE_CRITERIA.md` — conditions for calling both phases functional
- `POST_MVP.md` — explicitly deferred features and longer-term direction

## Authority

When code, designs, prompts, or later discussions conflict with this guide, this guide is the current product authority until it is intentionally updated.

