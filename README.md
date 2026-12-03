# TesterPath examples

Runnable code from the articles on [TesterPath](https://testerpath.com/), a practical software testing blog.
Every example here was run before it was published, and the article shows the real output.

| Folder | Article | What it shows |
|---|---|---|
| [black-box-vs-white-box](black-box-vs-white-box/) | [Black Box vs White Box Testing: Differences with Examples](https://testerpath.com/black-box-testing-vs-white-box-testing/) | One coupon function tested both ways. Coverage finds a branch the black box tests never ran, and a white box test catches the bug. |
| [playwright-vs-selenium-survey](playwright-vs-selenium-survey/) | [Playwright vs Selenium: What 2026 Survey Data Says](https://testerpath.com/playwright-vs-selenium/) | A short Python script that recounts the Playwright, Selenium and Cypress numbers from the public Stack Overflow Developer Survey 2026 data. |

## Requirements

- black-box-vs-white-box: Node.js 20 or newer. No npm packages are needed; it uses Node's built-in test runner.
- playwright-vs-selenium-survey: Python 3 with pandas, plus the survey CSV (see that folder's README).

## Run

```bash
git clone https://github.com/testerpath-com/testerpath-examples.git
cd testerpath-examples
npm run bbwb:blackbox   # 6 black box tests pass, coverage shows lines 14-16 never ran
npm run bbwb:all        # adds the white box tests: the Rs 5001 test fails on purpose
```

The failing test is intentional. It is the bug the article is about.

For the survey script, see [playwright-vs-selenium-survey/README.md](playwright-vs-selenium-survey/README.md).

## More free resources

Templates, checklists and cheat sheets for testers, free and with no sign-up: https://testerpath.com/resources/

## License

MIT
