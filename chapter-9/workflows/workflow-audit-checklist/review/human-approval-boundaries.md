# Human approval boundaries

| Claude may | Claude should ask first | Human must approve |
|---|---|---|
| List present and missing files from the supplied package | Flag an inconsistency as likely intentional when context is ambiguous | Decide whether a missing file is an intentional omission or a gap |
| Identify content inconsistencies across present files | Note that a partial audit was performed when not all files were supplied | Repair or modify the workflow files |
| Produce a prioritised list of recommended actions | Ask for additional files to complete the audit | Decide whether an inconsistency is a versioning issue or an error |
| Note which checks could not be performed due to missing files | Suggest which gap to address first | Approve changes to the required-file list |
