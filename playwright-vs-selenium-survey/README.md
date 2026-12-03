# Playwright vs Selenium: survey numbers

Code for the TesterPath article [Playwright vs Selenium: What 2026 Survey Data Says](https://testerpath.com/playwright-vs-selenium/).

`keep_rate.py` counts, from the public Stack Overflow Developer Survey 2026 data:

- how many people did extensive work with Playwright, Selenium and Cypress in the past year
- what share of those users also want to use the tool next year
- how many respondents chose "Developer, QA or test" as their role, and how many of them answered the tools question

## Get the data

The survey data is not stored in this repo. Download `survey_results_public.csv` from the
[2026 folder of the Stack Overflow survey repository](https://github.com/StackExchange/Survey/tree/main/packages/archive/2026)
(about 117 MB) and put it in this folder.

## Run

Needs Python 3 and pandas.

```bash
pip install pandas
python keep_rate.py
```

Expected output (also in `expected-output.txt`):

```
Playwright  used by 2,642  want to keep: 51.9%
Selenium    used by 1,272  want to keep: 30.6%
Cypress     used by   869  want to keep: 25.7%

QA or test respondents: 203
Answered the tools question: 80
```

We ran it with Python 3.13 and pandas 3.0 in December 2026.

## Data licence

The survey data is published by Stack Overflow under the Open Database License (ODbL 1.0).
The numbers above contain information from the Stack Overflow Developer Survey 2026.
