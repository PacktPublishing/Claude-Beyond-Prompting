# Revision triggers

Review and potentially revise this workflow when any of the following occur:

1. The `pr-summary` skill changes its output format in a way that affects grouping
   or the release note structure.

2. The `commit-message-helper` skill changes its output format or the conditions
   under which it is invoked.

3. The expected output format for release notes changes (e.g., a new section is
   required by the release manager).

4. The workflow produces release notes that consistently include changes not in the
   supplied evidence, or omit changes that were supplied.

5. The workflow is being used for weekly status updates or bug triage, indicating
   the trigger conditions or defaults need tightening.

6. The boundary between release notes and deployment instructions becomes unclear
   in practice.

7. A new supporting skill is added that should be part of the release note workflow
   (e.g., a changelog generator or a version tagger).

8. The audience for release notes changes and the output tone or structure no longer
   matches the reader's needs.
