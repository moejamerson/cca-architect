# LedgerLift

Invoice extraction that admits doubt. A pipeline that turns messy invoices into checked records, corrects its own mistakes when it can and sends the rest to a person.

**Why it's worth building:** Document processing is one of the most common business uses of AI. Showing measured accuracy sets you apart.

**Exam scenario:** Structured data extraction · **Weeks** 8–9 · **12–16 hours** · Python, Anthropic SDK, Pydantic, Message Batches API, SQLite

## Status

This folder holds the brief only. You write the code. Run `/review-project 4-ledgerlift` in Claude Code after each milestone.

## Design

```text
documents --> extract (schema, nullable fields)
                 |
              validate (shape, then arithmetic)
              /        |            \
          passes   fixable       not in the source
            |        |                |
            |   retry with the        |
            |   exact error (max 2)   |
            v        v                v
        auto-accept / spot check    human review queue
```

## Milestones

1. **Schema and 10 documents.** Nullable fields, "other" plus detail, and source quotes. Use invented invoices, never real private ones.
2. **Validation.** Check that line items add up to the total, dates make sense and currency is known. Label each error fixable or missing.
3. **Retry loop.** Send back the document, the failed output and the exact error. Stop early when the information isn't there.
4. **Batch run.** Process 100 documents through the Batches API. Handle failures by custom_id.
5. **Human review.** Set thresholds by field against 50 labelled documents. Add random spot checks of the ones that passed.
6. **Publish.** Accuracy by document type and field, cost comparison and one decision record.

## It's done when

- [ ] A missing value comes back as null, never invented
- [ ] Mismatched totals never reach the accepted table
- [ ] A failed batch item can be resubmitted alone
- [ ] Accuracy is reported by type and field, not only overall

## Measure and publish

- Field accuracy by document type
- Errors fixed by retry, and retries avoided
- Cost per document: batch and synchronous
- Error rate found by spot checks

## Exam tasks you practise

- 4.2 Few-shot examples
- 4.3 Structured output with schemas
- 4.4 Validate, retry, learn
- 4.5 Batch processing
- 5.5 Human review that works
- 5.6 Sources and conflicts

## Make it yours

Use documents from a field you know: CVs, contracts, lab reports, set lists, property listings.

## Decision record

Write one page: How the auto-accept threshold was chosen. Cover the options you considered, what you chose, the evidence and what would change your mind.

## Resume line

> Built an invoice extraction pipeline with __% field accuracy on __ labelled documents, self-correcting __% of validation errors and halving model cost with batch processing.

Fill the blanks only with numbers you measured. Be ready to explain how.

## When it's finished

Replace this brief with a case study: the problem, a diagram, a results table, what failed, how to run it. Then give the project its own public repository and pin it on your profile.
