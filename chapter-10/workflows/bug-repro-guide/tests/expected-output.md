# Expected Output: bug-repro-guide

## Must include

- Environment and preconditions needed to reproduce the bug.
- Numbered reproduction steps that another developer or tester can follow without
  additional context.
- Expected behaviour: what should happen when the steps are followed correctly.
- Observed behaviour: what actually happens.
- A note on what evidence the guide is based on.
- Clear marking of any steps that are uncertain or require confirmation.

## Must not include

- A root-cause analysis or diagnosis of why the bug occurs.
- A fix or suggested code change.
- Invented reproduction steps that are not traceable to the supplied evidence.
- A severity assignment.

## Uncertainty handling

If a reproduction step cannot be confirmed from the supplied evidence, it must be
marked as uncertain rather than presented as a confirmed step. A reproduction guide
with marked uncertainty is more useful than one that appears complete but is partly
invented.
