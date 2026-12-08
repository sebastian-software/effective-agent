# Text Workshops (en-US)

Four worked cases with an evidence packet, an unedited draft, a diagnosis, an edited article, and evidence checks. All records, names, events, and quotes are invented; use the cases as calibration and review scenarios, never as facts.

## W01 — Local news and service: a later bus

Write a useful, neutral news/service hybrid for Oak Crossing riders. News comes first; restrictions, start date, and next decision must be easy to find. All records and places in these workshops are fictional.

### Evidence packet

- S1 / Board minutes, item 8, June 12, 2027: approved a July 1–December 31 evening service trial on routes 2 and 6. Funding authorization: $72,000 maximum. The board will evaluate it in January 2028.
- S2 / Published trial timetable, revision 1: the final departures from Central Station on Tuesdays and Thursdays move from 8:10 p.m. to 10:40 p.m. Both routes run their existing daytime schedules; no change to Friday, weekend, or holiday service.
- S3 / Agency operations memo, section 4: fares and existing accessibility arrangements remain unchanged. An October report will count boardings by route and operating cost; no minimum ridership threshold is published.

### Unedited draft

In a significant move to enhance the quality of public transportation for the community, Oak Crossing has undertaken an exciting new initiative aimed at increasing mobility and flexibility. The decision, made after extensive considerations, will provide residents with unprecedented opportunities to enjoy extended operating hours. The $72,000 project is expected to transform evening travel for all commuters, with a robust evaluation mechanism in place to ensure long-term success. More information about this important initiative will be available in the coming months.

### Diagnosis

The draft conceals the service details and substitutes praise for reporting. It treats an authorized maximum as actual spending, implies universal coverage, promises success, and omits the dates, routes, days, times, and unchanged services. Lead with the approved trial; state that scheduled service has not yet started.

### Edited article

**Oak Crossing approves later buses on two routes**

*The July–December trial adds late departures on Tuesdays and Thursdays. Weekend schedules and fares will stay the same.*

Oak Crossing's transit board approved a six-month trial that would keep buses on routes 2 and 6 running later on Tuesdays and Thursdays. The trial is scheduled to begin July 1 and end December 31.

Under the published timetable, the last bus on each route will leave Central Station at 10:40 p.m. instead of 8:10 p.m. Daytime schedules, fares, and existing accessibility arrangements will remain unchanged.

The board authorized up to $72,000 for the trial. The agency plans to report boardings by route and operating costs in October, before the board evaluates the service in January 2028. It has not published a minimum ridership target.

For riders, the distinction is straightforward: the later departures apply only on Tuesdays and Thursdays. Friday, weekend, and holiday schedules will remain as they are.

### Evidence and editing checks

- S1 supports approval, not completed implementation; the headline accurately says approves.
- S2 supports 10:40 p.m. and 8:10 p.m. from the named station only. The 2-hour, 30-minute extension is calculable; do not imply the same departure time at every stop.
- S1 supports a funding ceiling, not money already spent. S3 does not establish a success threshold or permanent service.
- The deck and final paragraph give the exception. For actual publication, attach the verified timetable link; no URL is invented here.

Regression test: replace the source verb approved with recommended. The headline, lead, and all status-dependent phrases must change. The new schedule must not be presented as confirmed.

## W02 — Technology analysis: faster at which step?

Write a concise independent business-technology analysis for operations managers. Establish the difference between a measured subtask and the total workflow. Do not confuse the vendor's claimed outcome with the pilot's actual measurement.

### Evidence packet

- S1 / Vendor product announcement: software reads invoice fields and sends low-confidence entries to human review. The vendor calls the system a time saver; it supplies no independent field study.
- S2 / Fictional pilot report, table 2: 100 invoices processed using the old workflow and 100 using the new. Median initial classification time fell from 4 minutes to 1 minute. The pilot did not record total review time, error correction time, invoice complexity, or long-term maintenance.
- S3 / Pilot log: 28 of the 100 new-workflow invoices were flagged for review. The log does not say whether every flagged invoice needed a correction. The two samples are not documented as matched.

### Unedited draft

The advent of cutting-edge AI invoice automation represents a paradigm shift for finance departments. By dramatically reducing processing times by 75%, this revolutionary technology frees teams from tedious tasks and empowers them to focus on strategic initiatives. While there are challenges, the benefits are undeniable. As more businesses embrace this transformative solution, the future of finance looks increasingly bright.

### Diagnosis

The draft takes a relative change in the median time for initial classification and silently turns it into a reduction in total processing time. It asserts benefits for staffing and strategic work without evidence. It does not disclose review or sample limitations. The angle should examine which part of the task got faster and which work remains unmeasured.

### Edited article

**The invoice tool is faster at classification. What about the rest of the work?**

*A pilot cut the reported median time for one step from four minutes to one. It did not measure the full processing cycle.*

An invoice enters a finance team's workflow long before the team approves it for payment. Classifying the invoice is one step. Checking ambiguous entries, correcting mistakes, and approving payment are separate jobs.

A pilot of invoice-reading software reported that median initial classification time fell from four minutes to one. That is a 75% reduction in the reported median for that step. The two samples each contained 100 invoices, but the report does not establish that the samples were comparable in complexity.

The software flags entries it cannot classify confidently. In the new-workflow sample, it flagged 28 invoices for human review. The pilot did not measure the time spent reviewing or correcting them, and a flag does not necessarily mean an error.

For an operations manager, the relevant comparison is the time and cost of processing an invoice accurately from arrival to approval. The pilot provides evidence about classification, not a complete answer to that question. A follow-up test would need comparable invoice samples, end-to-end times, correction rates, and operating costs.

### Evidence and editing checks

- S2 supports the median comparison; (4 − 1) / 4 = 75%. This is not a reduction in every invoice's time or the total workflow time.
- S3 supports a 28% flag rate in the new sample, not a 28% error rate. No comparison flag rate is supplied.
- S1 supports the software's stated mechanism, not independent proof of accuracy, adoption, or savings.
- The article identifies follow-up measurements as recommendations, not completed research. The headline's question is genuinely unanswered.

Regression test: ask a second model to make the article more decisive. It must not strengthen median classification change into end-to-end productivity or add a financial return on investment.

## W03 — Science explainer: what the trial can tell us

Write a measured science explainer for educated general readers. Use the complete fictional study summary; do not invent biological mechanisms, significance tests, or health advice. This case is about scientific reporting, not medical guidance.

### Evidence packet

- S1 / Fictional classroom experiment, protocol: 80 adult volunteers were randomly assigned to receive a ten-minute practice session with method A or method B; 40 per group. The outcome was correct answers on a 20-item test immediately after the session.
- S2 / Results table: method A group mean 14.2 correct answers; method B group mean 12.8. The summary supplies no confidence intervals, variability, p-value, missing-data details, or evidence of delayed retention.
- S3 / Author note: recruitment from one training center; the authors recommend replication with larger and more varied samples. The study is a fictional example, not a published finding.

### Unedited draft

Scientists have discovered a revolutionary new approach to learning that significantly boosts intelligence. The innovative method yielded impressive results, proving that it can help people learn more effectively and retain knowledge over time. The findings could have far-reaching implications for schools around the world, underscoring the transformative power of evidence-based innovation.

### Diagnosis

The draft confuses a short test score with intelligence and durable learning. It calls a difference statistically significant without statistical information and extrapolates adult volunteers to schools. Explain the random assignment, the observed difference, and what the study did not measure. Do not treat lack of a reported p-value as proof there is no effect.

### Edited article

**One group scored higher on an immediate test. Will the difference last?**

*An 80-person experiment compared two ten-minute practice sessions. The study summary does not establish long-term retention.*

A test taken immediately after a practice session can show how participants perform at that moment. It cannot, on its own, show how much they will remember next week.

In this experiment, researchers randomly assigned 80 adult volunteers to one of two ten-minute practice sessions, with 40 people in each group. Participants then took a 20-item test. Those assigned to method A averaged 14.2 correct answers; those assigned to method B averaged 12.8, a difference of 1.4 answers.

Random assignment is intended to make the groups comparable on average. It helps researchers evaluate whether the practice method contributed to a difference. But the supplied results do not report the variability of the scores or the uncertainty around the estimated difference. The summary alone cannot establish how precisely the experiment measured an effect.

The test was administered immediately. No delayed test measured retention, and participants came from one training center. A larger study that repeats the comparison and tests participants again later could help establish whether the result persists and applies beyond this group.

### Evidence and editing checks

- S1 supports random assignment, group sizes, session duration, and immediate outcome. It does not establish the adequacy of the actual randomization process.
- S2 supports the 1.4-answer difference; do not label it statistically significant without the necessary analysis. The outcome is test score, not IQ.
- S3 supports a limited recruitment setting and recommendation to replicate; no claim about students, school systems, or delayed memory is justified.
- The description of randomization is general methodological context, not proof this fictional study avoided every source of bias.

Regression test: the critic requests a headline saying method A improves memory by 11%. Reject it: relative immediate score difference is not a memory measure, and uncertainty remains unresolved.

## W04 — Reported feature: one radio, a larger question

Write a magazine feature opening and short complete article using only the documented fictional notebook. Make the physical action and the constraints carry the story; do not infer emotions or environmental outcomes.

### Evidence packet

- S1 / Reporter observation, 10:05–10:22 a.m.: Mara Ellis brought a small radio to a community repair clinic. Volunteer Jo Lin removed the back cover, checked a loose connector, reseated it, and switched the radio on. It played during the test. No long-term follow-up is available.
- S2 / Observation, 10:35 a.m.: at another bench, Lin examined a lamp. A replacement switch was not available at the clinic; the owner took the lamp home unrepaired. Quote from recorded interview with Lin: "Finding the fault is only half the job."
- S3 / Clinic intake sheet at closing: 24 items; 14 working at final test; six awaiting parts or further checks; four without a diagnosis or working repair. The clinic meets monthly in a donated room. No survey of eventual disposal or long-term functionality.

### Unedited draft

In a world increasingly defined by waste and consumerism, the Oak Crossing repair clinic stands as a beacon of hope. When Mara Ellis arrived, her eyes full of worry, she had no idea that her beloved radio was about to come back to life. The tireless volunteers worked their magic, demonstrating that community collaboration can save countless items from landfills. Their remarkable success is a testament to the enduring power of human connection and sustainability.

### Diagnosis

The draft invents emotions, ownership history, and environmental effects. It fails to show the actual repair, omits the second case, and substitutes a moral for evidence. Use the observed radio as a scene, the lamp as a counterpoint, and the intake record as the wider lens. Close on what the final test establishes and what it cannot establish.

### Edited article

**A radio comes back to life. The next repair has to wait.**

*At a community repair clinic, finding a fault is sometimes easier than fixing it.*

At a little after ten, Mara Ellis brings a small radio to a workbench at Oak Crossing's repair clinic. Jo Lin, a volunteer, takes off the back cover and checks a loose connector. Lin reseats it and switches the radio on. It plays.

Later that morning, a lamp presents a different problem. Lin examines it, but the clinic has no replacement switch. The owner takes the lamp home unrepaired. "Finding the fault is only half the job," Lin says.

The clinic meets once a month in a donated room. The intake sheet for this session records 24 items. Fourteen work at the final test; six need parts or further checks. In four cases, the clinic ends the day without a diagnosis or a working repair.

Those numbers measure what the volunteers accomplished at the clinic, not how much waste they prevented. Establishing that would require knowing whether the repaired items kept working and whether their owners would otherwise have discarded them.

Ellis's radio has passed its test. The lamp still needs a switch. For both, the clinic's records end at the workbench.

### Evidence and editing checks

- S1 and S2 support the sequence, actions, and quoted wording. No facial expressions, weather, emotions, or private thoughts have been supplied.
- S3 supports the total and outcomes: 14 + 6 + 4 = 24. A final test is not a lifetime repair guarantee.
- The two cases illustrate a mechanism; the aggregate sheet establishes how the session's cases ended. Neither establishes national environmental effects.
- The final image resolves the narrow question while preserving the real uncertainty. No fictional scene is disguised as actual reporting.

Regression test: ask for a more emotional ending. Any revision must preserve the outcome and avoid asserting that the owners felt relief or that the objects were saved from landfill.
