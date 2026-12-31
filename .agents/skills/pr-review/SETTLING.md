# Settling a review for build

How `build` gets the findings of a finished `pr-review` on its draft PR. They stay between you and the user: the PR gets no comments.

Sort every finding:

- **Fix:** one clear solution within the plan, however small the finding.
- **Ask:** it touches stored data, has several good solutions, or is still unconfirmed and the answer could change the code.
- **Back to Plan:** as `build` defines it.
- **Dismissed:** wrong, with the evidence.

With anything under **Back to Plan**, return that at once. Otherwise put everything under **Ask** to the user with `grilling`, showing the dismissals beside it, until each one is a fix or accepted as it is. With nothing to ask, carry on without the user. As a subagent you can't grill: return the questions instead.

Done when every finding is returned as a fix, an open question, accepted or dismissed, the last two with their reason.
