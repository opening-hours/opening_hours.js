<!-- SPDX-FileCopyrightText: © opening_hours.js contributors -->
<!-- SPDX-License-Identifier: LGPL-3.0-only -->
# holidays
## Overview

This library supports both **Public Holidays (PH)** and **School Holidays (SH)** for various countries:

- **Total**: 67 countries with holiday data (PH and/or SH)
- **School Holidays**: 33 countries (all via [OpenHolidays API](https://openholidaysapi.org))
- **Public Holidays**: 65 countries (defined in YAML files, compared with [date-holidays](https://github.com/commenthol/date-holidays))

School holiday data is generated from the local OpenHolidays data submodule and merged with YAML holiday definitions using:
```bash
node scripts/generate-holiday-definitions.mjs
```

This generates `src/holidays/generated-openholidays.mjs` which consolidates all holiday definitions.

## Contributing calendar data

Check the original data source before opening an issue in this repository:

- **Public Holidays (`PH`)**: contribute missing or incorrect data to [date-holidays](https://github.com/commenthol/date-holidays). Once it is available upstream, it must still be synchronized with the local YAML definition.
- **School Holidays (`SH`)**: contribute missing or incorrect data to [OpenHolidays API data](https://github.com/openpotato/openholidaysapi.data). Regenerate `src/holidays/generated-openholidays.mjs` after updating the submodule.

If the upstream repository already contains the required data, opening_hours.js needs a data update rather than a new upstream contribution.

For the background and broader discussion about consolidating holiday data, see [issue #300](https://github.com/opening-hours/opening_hours.js/issues/300).

## Deciding which holidays do apply

Because each country/culture has it‘s own important dates/events, holidays are defined on a country level. The country wide definition can be overwritten as needed by more specific definitions. Because this library works with the OSM ecosystem, those boundaries are based on OSM.

More specifically, the dataset on which a decision is made which holidays apply for a given location is based on [Nominatim](https://wiki.openstreetmap.org/wiki/Nominatim).

Consider this [Nominatim reverse geocoding][] query: https://nominatim.openstreetmap.org/reverse?format=json&lat=49.5487&lon=9.8160&zoom=18&addressdetails=1&accept-language=de,en

which returned the following JSON object:

```JSON
{
  "place_id": "2614369044",
  "licence": "Data © OpenStreetMap contributors, ODbL 1.0. https://www.openstreetmap.org/copyright",
  "osm_type": "way",
  "osm_id": "416578669",
  "lat": "49.5438327",
  "lon": "9.8155867",
  "display_name": "K 2847, Lauda-Königshofen, Main-Tauber-Kreis, Regierungsbezirk Stuttgart, Baden-Württemberg, 97922, Deutschland",
  "address": {
    "road": "K 2847",
    "town": "Lauda-Königshofen",
    "county": "Main-Tauber-Kreis",
    "state_district": "Regierungsbezirk Stuttgart",
    "state": "Baden-Württemberg",
    "postcode": "97922",
    "country": "Deutschland",
    "country_code": "de"
  },
  "boundingbox": [
    "49.5401338",
    "49.5523393",
    "9.8003394",
    "9.8274515"
  ]
}
```

as of 2016-06-29.

For now it has been enough to make a decision based on the fields `address.country_code` and `address.state` and thus only those two levels are supported right now in the data format. But the other information is there when needed, just extend the data format and source code to make use of it.

Note that you will need to use exactly the same values that Nominatim returns in the holiday definition data format which is described next.
Also note that the definition is based on Nominatim results in local language so you will likely need to adjust the `accept-language` URL get parameter from the example.
Refer to [Nominatim/Country Codes](https://wiki.openstreetmap.org/wiki/Nominatim/Country_Codes) for the country codes to language code mapping used for this specification.

You can use https://www.openstreetmap.org to get the coordinates for the states you are defining holidays for. Just search the state and position the map view on that state. Copy the latitude and longitude from the address bar. Consider this example of a permalink:

https://www.openstreetmap.org/#map=15/49.5487/9.8160

You can now use the `&lat=49.5487&lon=9.8160` parameters and use them instead of the once in the example Nominatim query shown above. Note that you should include this Nominatim URL for each defined state using the `_nominatim_url` key (see below).
The `_nominatim_url` is intended to make testing of the holiday definitions easier.

You can also specify `_nominatim_url` as a [Nominatim search][] directly using: https://nominatim.openstreetmap.org/search?format=json&country=Deutschland&state=Berlin&&zoom=18&addressdetails=1&limit=1&accept-language=de,en

## Holiday definition format

Data format version `3.0.0`. The data format will probably need to be adapted to support more holiday definitions in the future.
The data format versioning complies with [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

Each country has it’s own [YAML] file below [./holidays/][ohlib.holidays] with
the `address.country_code` as the file name. Lets take a look at the
(shortened) [`de.yaml`][ohlib.holidays.de.yaml] file as an example for the
general structure:

```YAML
---

_nominatim_url: 'https://nominatim.openstreetmap.org/reverse?format=json&lat=49.5487&lon=9.8160&zoom=18&addressdetails=1&accept-language=de,en'
# Somewhere in this country.

PH: []  # https://de.wikipedia.org/wiki/Feiertage_in_Deutschland

Baden-Württemberg:  # Does only apply in Baden-Württemberg
  _state_code: bw
  # Short string which can be used to refer to this entry in the test framework.
  # Needs to be unique for the country wide definition.
  # Should be specified when a commonly known code exists for the country/state.

  _nominatim_url: 'https://nominatim.openstreetmap.org/reverse?format=json&lat=49.5487&lon=9.8160&zoom=18&addressdetails=1&accept-language=de,en'
  # Somewhere in this state/state.

  # PH: []
  # This more specific rule set overwrites the country wide one (they are just ignored).
  # You may use this instead of the country wide with when one state
  # totally disagrees about how to do public holidays.

  SH: []
  # school holiday normally variate between states
```

The dictionary of the country either consists of `PH`, `SH` or the value of `address.state` (under the assumption that `address.state` will never be equal to `PH` or `SH`, probably a poor assumption, will need to be changed). When `PH` or `SH` is defined at this level it applies country wide. Those country wide definitions can be overwritten for an `address.state` by creating an additional dictionary with the name set to `address.state` and define `PH` or `SH` accordingly.

Note that the data format versions below 2.2.0 used JSON as data serialization language. The data structure remains the same as 2.1.0 however.

Holiday data is generated into `generated-openholidays.mjs`, whose country exports are imported directly by the parser.

### Holiday definition format: PH

Now lets look at the public holiday (`PH`) definition in more detail. Each `PH` definition consists of an array of dictionaries for each holiday.

The following keys in the dictionary are supported:

* `name`: Holiday name in local language.
* `fixed_date`: Array consisting of two integers representing month and day.
* `variable_date`: The name of a movable event. The movable events and the formulas for calculating them for a given year are defined in the `getMovableEventsForYear` function.
* `offset`: Optional, defaults to 0. Offset in days to `variable_date`. Can only be used when `variable_date` is specified.
* `only_states`: Optional. Array of `address.state` strings for which the holiday applies.
* `shift_rule`: Optional. Rule for transferable fixed-date holidays, using a small date-holidays-like DSL (domain-specific language), e.g. `if tuesday,wednesday then previous monday if thursday,friday then next monday`. Can only be used when `fixed_date` is specified.
* `substitute_rule`: Optional. Rule for additive substitute holidays, using the same DSL as `shift_rule`, e.g. `if saturday,sunday then next monday`. Can only be used when `fixed_date` is specified.
* `substitute_name`: Optional. Alternative holiday name for the substitute day generated by `substitute_rule`.

Only one of `fixed_date` or `variable_date` can be used for one holiday.
If `shift_rule` is set, the holiday is moved to the shifted date. If the shifted date would collide with another fixed holiday in the same year, the original date is kept. This is for holidays that legally move.
If `substitute_rule` is set, the original date stays a holiday and an additional substitute day is added when the holiday falls on a trigger weekday.
If `substitute_name` is set together with `substitute_rule`, that name is used only for the added substitute day while the original holiday keeps `name`.

```YAML
PH:  # https://de.wikipedia.org/wiki/Feiertage_in_Deutschland
  - {'name': 'Neujahrstag', 'fixed_date': [1, 1]}
  - {'name': 'Heilige Drei Könige', 'fixed_date': [1, 6], 'only_states': [Baden-Württemberg, Bayern, Sachsen-Anhalt]}
  - {'name': 'Tag der Arbeit', 'fixed_date': [5, 1]}
  - {'name': 'Karfreitag', 'variable_date': easter, 'offset': -2}
  - {'name': 'Ostersonntag', 'variable_date': easter, 'only_states': [Brandenburg]}
  - {'name': 'Ostermontag', 'variable_date': easter, 'offset': 1}
  - {'name': 'Christi Himmelfahrt', 'variable_date': easter, 'offset': 39}
  - {'name': 'Pfingstsonntag', 'variable_date': easter, 'offset': 49, 'only_states': [Brandenburg]}
  - {'name': 'Pfingstmontag', 'variable_date': easter, 'offset': 50}
  - {'name': 'Fronleichnam', 'variable_date': easter, 'offset': 60, 'only_states': [Baden-Württemberg, Bayern, Hessen, Nordrhein-Westfalen, Rheinland-Pfalz, Saarland]}
  - {'name': 'Mariä Himmelfahrt', 'fixed_date': [8, 15], 'only_states': [Saarland]}
  - {'name': 'Tag der Deutschen Einheit', 'fixed_date': [10, 3]}
  - {'name': 'Reformationstag', 'fixed_date': [10, 31], 'only_states': [Brandenburg, Mecklenburg-Vorpommern, Sachsen, Sachsen-Anhalt, Thüringen]}
  - {'name': 'Allerheiligen', 'fixed_date': [11, 1], 'only_states': [Baden-Württemberg, Bayern, Nordrhein-Westfalen, Rheinland-Pfalz, Saarland]}
  - {'name': 'Buß- und Bettag', 'variable_date': nextWednesday16Nov, 'only_states': [Sachsen]}
  - {'name': '1. Weihnachtstag', 'fixed_date': [12, 25]}
  - {'name': '2. Weihnachtstag', 'fixed_date': [12, 26]}
```

Order matters, "first come first serve"/"first rule wins" is used to determine the name of a holiday. Evaluation is done in sequence so if two PH definitions evaluate to the same date for a given year, then the first definition is used.

### School Holidays (SH)

**Data Sources:**
- **OpenHolidays API data** (33 countries): Read from the local submodule, from 2020 onwards
- **YAML Fallback**: Available as fallback strategy (see `xa.yaml` for example structure)

> **Note:** The `xa.yaml` file is a generic example country demonstrating the YAML format for school holidays.
> This structure can be used as a fallback if OpenHolidays API is unavailable, or for countries not yet in OpenHolidays.
> **Please contribute** missing school holiday data to the [OpenHolidays API data repository](https://github.com/openpotato/openholidaysapi.data).

**Updating School Holidays:**

Run the generator to rebuild from the local data sources:
```bash
node scripts/generate-holiday-definitions.mjs
```

This script:
1. Reads school holiday data from the local [OpenHolidays API data repository](https://github.com/openpotato/openholidaysapi.data)
2. Merges with YAML-based public holidays (PH)
3. Generates `src/holidays/generated-openholidays.mjs`
4. Generates one named export per country

**Manual YAML Definition (fallback only):**

> ⚠️ **Important:** School holidays should preferably be contributed to the [OpenHolidays API data repository](https://github.com/openpotato/openholidaysapi.data) rather than maintained as YAML in this repository. YAML definitions are only recommended as a temporary fallback for countries not yet available in OpenHolidays.

For emergency fallback scenarios, school holidays can be manually defined in YAML files. The format consists of an array of dictionaries, where each dictionary defines one school holiday. The `name` key contains the holiday name (preferably in local language). Year keys (4-digit strings) define time ranges as arrays of 4 integers:

- **Integers 1-2:** Month and day of the first day of the school holiday
- **Integers 3-4:** Month and day of the last day of the school holiday

Multiple time ranges can be defined per holiday.

**Example YAML structure:**

```YAML
SH:
  - name: 'Summer Holidays'
    '2024': [7, 25, 9, 8]
    '2025': [7, 31, 9, 14]
  - name: 'Winter Holidays'
    '2024': [12, 23, 1, 5]
    '2025': [12, 22, 1, 6]
```

Note: Year keys are strings for compatibility reasons. See `xa.yaml` for a complete example.

**Important Notes:**
- All school holidays are sourced from OpenHolidays API (from 2020 onwards)
- YAML-based school holidays should only be used as fallback (see `xa.yaml` for example)
- The generated file should not be edited manually - run `node scripts/generate-holiday-definitions.mjs` instead
- If some school holidays are the same for all states, you can define them on country level

### Hints

* **To regenerate holiday definitions**: Run `node scripts/generate-holiday-definitions.mjs`
* Note that you should include the definitions in order (see [#126](https://github.com/opening-hours/opening_hours.js/issues/126#issuecomment-156853794) for details).
* Please also add the source for this information (in form of an URL) as comment. Like shown in the examples above. Usually Wikipedia in the local language is a great source.
* You can use `make check-holidays` to check all regions of all countries.

[ohlib.holidays]: https://github.com/opening-hours/opening_hours.js/tree/main/holidays
[ohlib.holidays.de.yaml]: https://github.com/opening-hours/opening_hours.js/blob/main/holidays/de.yaml
[YAML]: https://en.wikipedia.org/wiki/YAML
[Nominatim search]: https://wiki.openstreetmap.org/wiki/Nominatim#Search
[Nominatim reverse geocoding]: https://wiki.openstreetmap.org/wiki/Nominatim#Reverse_Geocoding
