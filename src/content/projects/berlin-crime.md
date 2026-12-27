---
title: Age and crime in Berlin's districts
topic: Data engineering
short: Berlin crime
order: 2
start: 2023-10
end: 2024-03
accent: green
question: Do districts with a younger population see more recorded crime, and which crimes are rising?
keyNumbers:
  - { value: "+57%", label: "drug offences, 2012 to 2019" }
  - { value: "−30%", label: "robberies, 2012 to 2019" }
  - { value: "12", label: "districts" }
did: Built an automated ETL pipeline that loads two open datasets into SQLite, with tests that run in GitHub Actions on every push. Analysed population by age group against eight years of crime records.
outcome: The data shows patterns, but no proven link between age and crime.
tools: [Python, SQL, SQLite, Bash, Jayvee, GitHub Actions]
repo: https://github.com/ishmam367/FAU-DATA-ENGINEERING
visual:
  kind: line-chart
  caption: Recorded drug offences and robberies in Berlin, 2012 to 2019
  xLabel: Year
  series:
    - name: Drug offences
      points:
        - { x: 2012, y: 11687 }
        - { x: 2013, y: 12746 }
        - { x: 2014, y: 12878 }
        - { x: 2015, y: 15176 }
        - { x: 2016, y: 14407 }
        - { x: 2017, y: 15503 }
        - { x: 2018, y: 16700 }
        - { x: 2019, y: 18334 }
    - name: Robberies
      points:
        - { x: 2012, y: 6283 }
        - { x: 2013, y: 6088 }
        - { x: 2014, y: 5583 }
        - { x: 2015, y: 5318 }
        - { x: 2016, y: 5046 }
        - { x: 2017, y: 4165 }
        - { x: 2018, y: 4202 }
        - { x: 2019, y: 4395 }
---
