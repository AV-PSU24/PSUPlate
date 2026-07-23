# Phase 2 — Menu and Nutrition Ingestion Requirements

## Goal

Automatically create and maintain the active Penn State food catalog from Penn State's public menu and nutrition interfaces.

The implementation may use HTTP requests, HTML parsing, browser automation, or vision/OCR where necessary. The requirement is reliable structured data, not a specific scraping technology.

## 1. Source Priority

Use sources in this order:

1. Structured data or requests used by Penn State's public pages
2. Server-rendered HTML and tables
3. Automated browser interaction when selection state or JavaScript requires it
4. Vision/OCR only when required information is not available structurally

Vision must not replace more reliable structured parsing simply to make the system appear more AI-driven.

## 2. Menu Observation

The system observes Penn State's current menu for:

- East
- South
- North
- West
- Pollock

It must identify, when available:

- Hall
- Food place or station
- Food name
- Current-menu presence
- Applicable date or weekly menu context
- Official food-detail or nutrition reference
- Dietary labels displayed by Penn State

## 3. Nutrition Retrieval

For every observed premade food, obtain and normalize:

- Official food name
- Official serving size
- Calories per serving
- Protein, carbohydrates, and fat when provided
- Official allergens and dietary labels when provided
- Source URL or source identifier
- Observation timestamp

If Penn State provides a selection interface that can display all foods in a table, the process should automate those selections and parse the resulting table.

## 4. Weekly Catalog Refresh

The catalog grows from foods observed on Penn State menus.

For every refresh:

1. Mark catalog foods unavailable by default.
2. Observe the newly published/current menu.
3. Match each observed item to an existing stable food identity when possible.
4. Mark matched foods available and update changed current information.
5. Retrieve and validate nutrition for new foods.
6. Add new verified foods to the catalog.
7. Leave absent foods stored but unavailable.
8. Produce a change summary for review.

The student app displays only foods active in the current observed menu scope.

## 5. Change Detection

The system must distinguish:

- New food
- Existing unchanged food
- Nutrition change
- Serving-size change
- Allergen or dietary-label change
- Food removed from the current menu
- Food place or hall association change
- Parse failure or missing field

Changes must not silently corrupt existing logs.

## 6. Validation Rules

A food is eligible for the active catalog only when it has:

- Food name
- Hall
- Food place
- Official serving size
- Calories per official serving
- A retained official source reference

Rules:

- Missing nutrition means excluded until verified.
- Invalid or ambiguous calorie values mean excluded pending review.
- OCR-derived numeric values require confirmation before becoming active.
- Duplicate foods at different halls remain separate availability records even if they share a nutrition definition.
- Parsing failures must be visible to the developer; they must not be treated as an empty Penn State menu.

## 7. Data Quality and Review

The ingestion process must create a readable summary containing:

- Foods added
- Foods updated
- Foods made unavailable
- Foods excluded for missing information
- Fields that failed validation
- Source pages that could not be read

An automated refresh must be reversible or reproducible from retained source metadata and observations.

## 8. Responsible Access

- Cache imported information in the app database.
- Do not request Penn State pages every time a student searches.
- Use a reasonable scheduled refresh frequency.
- Retain attribution and links to official Penn State information.
- Review Penn State's applicable access rules before increasing automation volume or launching broadly.

## 9. Phase 2 Boundaries

The initial ingestion phase does not need to:

- Estimate buffet scoops or pieces
- Parse create-your-own ingredient combinations into meals
- Generate calorie values from photos of food
- Build a complete historical Penn State food database before launch
- Recommend foods to students
- Modify student logs when source nutrition changes

## 10. Known Official Interfaces

- Penn State weekly menus: https://menus.psu.edu/
- Penn State University Park dining locations: https://liveon.psu.edu/university-park/dining

These are starting references, not hard-coded architectural assumptions. The implementation should document the exact observed requests and selectors it ultimately relies on.

