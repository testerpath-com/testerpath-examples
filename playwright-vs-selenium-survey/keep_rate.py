import pandas as pd

df = pd.read_csv("survey_results_public.csv", low_memory=False)

def tool_counts(column):
    return df[column].dropna().str.split(";").explode().str.strip().value_counts()

used = tool_counts("CodeTestHaveWorkedWith")
kept = tool_counts("CodeTestAdmired")

for tool in ["Playwright", "Selenium", "Cypress"]:
    rate = kept[tool] / used[tool] * 100
    print(f"{tool:<11} used by {used[tool]:>5,}  want to keep: {rate:.1f}%")

qa = df[df["Role"] == "Developer, QA or test"]
print(f"\nQA or test respondents: {len(qa)}")
print(f"Answered the tools question: {qa['CodeTestHaveWorkedWith'].notna().sum()}")
