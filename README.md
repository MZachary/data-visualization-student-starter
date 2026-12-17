# Where Electricity Begins

An interactive exploration of how electricity generation changes by fuel, time, and region—and of
the power plants behind those patterns.

**[Explore the live project](https://mzachary.github.io/data-visualization-student-starter/)**
· Built for [Constructing Visualizations](https://github.com/curran/constructing-visualizations)

![The final electricity explorer maps the power plants behind regional generation patterns](docs/readme/week-13-plant-map.png)

## The question that started the project

Most of us use electricity constantly without knowing where it was generated or which fuels made
it possible. I began this project with a broad question: **How is electricity generated in America?**

I wanted to make it possible to move between a few related questions:

- How does a region's generation mix change throughout an average day?
- How different are two regions when their profiles are aligned to local time?
- What does an average hide about individual days or seasons?
- Where are the plants associated with those regional patterns?

The first idea was a single view with bands showing the amount of electricity from each source.
As I worked with the data, the project became less about producing one impressive chart and more
about building a sequence of comparisons: one fuel, one hour, one day, another region, and finally
the physical plants behind the numbers.

## Starting with one hour

The first electricity prototype in Week 3 was intentionally simple. It loaded hourly generation
data from the U.S. Energy Information Administration (EIA), let the viewer choose a reporting area
and UTC hour, and encoded each fuel source as a horizontal bar.

**[Open the Week 3 prototype](https://mzachary.github.io/data-visualization-student-starter/?example=3&hideSidebar=true)**

![Week 3: the first hourly generation chart](docs/readme/week-03-first-chart.png)

This version helped me understand the data before trying to tell a larger story. It also established
two rules that stayed with the project: negative values matter, especially for storage and pumping,
and a missing report should never be silently turned into zero.

The limitation was just as useful. A single hour answers “what is happening now?” but not “what is
typical?” or “how does this change?” In Weeks 4 and 5 I replaced the snapshot with multiseries line
charts, added time-range controls, and made fuels selectable. The lines revealed daily patterns much
better than bars, while the bars remained useful for a close comparison at one selected hour.

## The comparison breakthrough

By Week 6, the biggest missing piece was place. Looking at California and then Texas in separate
views made comparison harder than it needed to be, so I rebuilt the layout around two coordinated
panels.

**[Open the Week 6 comparison](https://mzachary.github.io/data-visualization-student-starter/?example=6&hideSidebar=true)**

![Week 6: California and Texas shown side by side on shared scales](docs/readme/week-06-comparison.png)

This was the first version that felt like the project rather than an isolated chart. Both regions use
the same scales and fuel colors, and moving across either plot inspects the same local clock hour in
both. The paired bars below the plots make precise hourly differences easier to scan. A toggle lets
the viewer compare absolute generation in MWh or each fuel's share of reported generation.

Local time became an important design decision. Electricity demand follows people's daily routines,
so comparing 18:00 in California with 18:00 in Texas is often more meaningful than comparing the
same UTC instant. Because EIA regions can span time zones, the interface states the reference city
used for each region instead of pretending that every regional boundary has one official clock.

## Looking behind the average

The Week 6 data covered only part of September. For Week 8, I expanded the project to January, July,
and September 2026 across all 13 EIA regions. Each region/month combination is stored as a compact
JSON shard and loaded only when selected, which made the larger dataset practical in the browser.

**[Open the Week 8 daily-variation explorer](https://mzachary.github.io/data-visualization-student-starter/?example=8&hideSidebar=true)**

That additional history made two new interactions possible:

- Compare seasons by choosing different months in the two panels.
- Draw individual days behind the average, identify an unusual daily line, and open that date's full
  fuel mix.

In Week 10 I added linked brushing so a viewer can summarize a meaningful window such as the evening
ramp instead of being restricted to one hour. Hovering a fuel previews it across both charts;
clicking pins the selection. The visual context stays in place even when attention narrows to one
fuel or one time window.

**[Open the Week 10 brushing interaction](https://mzachary.github.io/data-visualization-student-starter/?example=10&hideSidebar=true)**

## Connecting patterns to places

The map was part of my earliest sketch, but it required a second dataset and a careful definition of
what “belongs” to a region. In Week 11 I joined the EIA plant inventory to balancing-authority
reference data, then connected that map to the fuel selections in the generation charts. Week 13
refined the result after feedback by making map scope, time-window state, line inspection, and active
fuel filters more explicit.

**[Open the Week 11 map milestone](https://mzachary.github.io/data-visualization-student-starter/?example=11&hideSidebar=true)**

The final project has two linked views. **Generation patterns** compares the shapes of two regional
profiles on a shared scale. A viewer can switch months, inspect an actual day or an average day,
compare MWh with share, brush a time window, and focus on individual fuels.

![Week 13: the final linked generation-pattern view](docs/readme/week-13-generation-patterns.png)

**Power plants** changes the question from “when and how much?” to “where?” Dots are sized by
nameplate capacity, can be filtered by minimum capacity, and can be searched by name, county, state,
or EIA plant ID. Fuel highlighting is shared with the charts, and selecting a plant reveals its fuel
mix, operating generator count, authority, and capacity.

![Week 13: the final power-plant view](docs/readme/week-13-plant-map.png)

The map and charts are related, but they are not interchangeable. The map shows a fixed September
2026 inventory and **nameplate capacity in MW**; the charts show **hourly net generation in MWh**.
Capacity is not actual output, and the interface calls out that distinction rather than implying that
the two datasets should reconcile exactly.

## What the final explorer supports

- Compare any two of the 13 EIA regions on matching axes.
- Compare January, July, and September 2026, either linked or independently.
- Switch between average-day and actual-day profiles.
- Reveal the daily variation hidden by an average.
- Inspect one local hour or brush an inclusive multi-hour window.
- Compare absolute generation with share of the reported fuel mix.
- Preview or pin fuels across charts, summary bars, and the plant map.
- Browse 14,066 Lower 48 power plants representing 25,547 operating generators.
- Search plants and filter them by capacity without losing the regional comparison state.

## Data choices and caveats

The generation data comes from the EIA's
[Hourly Electric Grid Monitor](https://www.eia.gov/opendata/browser/electricity/rto/fuel-type-data).
The plant map uses the September 2026
[EIA-860M generator inventory](https://www.eia.gov/electricity/data/eia860m/) and EIA-930 balancing-
authority reference tables. State boundaries come from
[US Atlas](https://github.com/topojson/us-atlas), derived from U.S. Census cartographic boundaries.

A few choices are essential to interpreting the views correctly:

- Monthly averages include dates with all 24 local clock-hour bins, but an individual fuel can still
  have missing observations.
- Missing observations are excluded rather than treated as zero. Negative net generation is kept.
- When both panels use the same month, the average uses dates eligible in both panels so the
  comparison covers the same days.
- MWh and percentage answer different questions. A region can generate more renewable electricity
  in absolute terms while renewable sources make up a smaller share of its total.
- Plant regions come from generator balancing-authority codes, not from state boundaries. A plant
  can therefore appear outside the namesake state of the region it serves.
- The plant inventory excludes Alaska and Hawaii in this view and keeps generators with unmatched
  authority codes available in a separate map scope rather than guessing their regions.

More detailed methodology and provenance live with the relevant iterations:
[Week 8](src/assignments/week-08/README.md),
[Week 10](src/assignments/week-10/README.md),
[Week 11](src/assignments/week-11/README.md), and
[Week 13](src/assignments/week-13/README.md).

## Implementation

The project is a React and TypeScript application built with Vite. D3 modules handle scales,
geographic projections, hierarchy calculations, CSV parsing, and other visualization math; React
manages controls and coordinated interaction state. The charts and map use accessible SVG alongside
native buttons, selects, and range controls so keyboard and touch users do not have to reproduce
precise pointer gestures.

The repository preserves each weekly assignment instead of overwriting the previous version. That
makes the design process visible in the code and keeps earlier decisions reproducible. Week 7 is a
separate but useful detour: a Canvas-based
[hyperbolic tree of 12,650 reptile species](src/assignments/week-07/README.md) that explored hierarchy,
focus-and-context navigation, and large-scale rendering before I returned to the electricity project.

## Run locally

```sh
npm install
npm run dev
```

Open the local URL shown by Vite to see the final project. Use **View project archive** or press
Escape to reveal every saved iteration. You can also use `?example=6` (for example) to open a weekly
iteration with the archive visible; add `&hideSidebar=true` to any explicit iteration URL for a
full-width view.

To check the production build and calculation tests:

```sh
npm run build
npm run lint
node --test src/assignments/week-13/interaction.test.mjs \
  src/assignments/week-11/plants.test.mjs \
  src/assignments/week-10/window.test.mjs \
  src/assignments/week-08/data.test.mjs
python3 -m unittest discover -s tests
```

## What I learned

The largest change in my thinking was moving from “show the dataset” to “support a sequence of
questions.” A bar chart was enough to start learning the data, but comparison required shared axes,
time required lines, averages required access to individual days, and the question of origin required
a map and a second dataset.

I also learned that the most important visualization work often happens outside the marks themselves:
defining a fair comparison, explaining local time, preserving missing and negative values, separating
capacity from generation, and making an interaction recoverable. The final result is more complex
than the Week 3 chart, but every added control is tied to a question that the earlier prototype could
not answer.

If I continue the project, the next step would be user testing with a small set of comparison tasks,
followed by tightening the explanatory text and default states around the questions people find most
interesting.
