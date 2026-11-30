/* Independent fictional procedures. Each passage has four keyed questions.
   The first option in each source row is the key; bank.js shuffles A–E. */
const technicalAdvanced = [
['Equipment issue','E17',`Use this procedure to process requests for portable measuring equipment. Make decisions using only the information below.

1. Equipment status
Equipment must have no reported damage and a valid inspection. An inspection remains valid through the end of the 30th day after inspection. On day 31, it is overdue. If damage is reported or the inspection is overdue, mark the equipment HOLD and refer it to the inspection desk. This rule overrides every other instruction below, including urgent requests. A supervisor's signature does not remove a HOLD.

2. Request details
A request must include the employee's full name, employee number and equipment category. If any detail is missing, return the request for clarification. However, if the HOLD rule applies, record the HOLD and make the inspection referral first. After clarification, retain the request's original arrival time when determining its place in the queue.

3. Release requirements
Confirm that the request details are complete, the equipment meets the status requirements and the employee appears on the current authorization list for that category. Record these three checks on the issue form. Then obtain the supervisor's signature. Only requests meeting all these requirements enter the ready queue or receive equipment. An employee absent from the list must obtain authorization first.

4. Queue order
Process ready urgent requests before ready routine requests. Within either priority, use the earliest original arrival time. Urgent status changes queue priority only; it does not waive any requirement.`,[
['An urgent request is complete, the employee is authorized, and the supervisor has signed. No damage is reported, but the equipment was inspected 31 days ago. What should happen next?',
 ['Mark HOLD and refer the equipment to the inspection desk','Release it because the supervisor has approved the urgent request','Place it first in the ready urgent queue','Return it for clarification of the employee details','Obtain a second signature and release it'],
 'Day 31 is overdue. The HOLD and referral take priority over urgency and signature; neither permits release.'],
['A routine request omits the employee number but gives the full name and category. The equipment is undamaged and was inspected exactly 30 days ago. What action applies?',
 ['Return the request for clarification and retain its original arrival time','Mark HOLD because the inspection is already overdue','Enter it in the ready queue while awaiting the number','Use the supervisor signature in place of the number','Refer it for inspection before requesting clarification'],
 'Day 30 is still valid, so HOLD does not apply. Missing details require clarification, without changing the original arrival time.'],
['A request is complete, the equipment meets the status requirements, and the employee is authorized. All three checks are recorded, but the supervisor has not signed. What is the next required step?',
 ["Obtain the supervisor's signature",'Enter the ready queue and obtain a signature later','Release the equipment and collect a signature afterwards','Repeat the inspection before seeking approval',"Use the employee's signature instead if the request is urgent"],
 'The signature follows the recorded checks. Both queue entry and release must wait; urgency does not substitute another signature.'],
['At 09:05: P is routine, arrived 08:10 and meets all release requirements. Q is urgent, arrived 08:25 and met all requirements after clarification at 09:00. R is urgent, arrived 08:40 and meets all requirements. S is urgent, arrived 08:00 but remains on HOLD. Which request is first?',
 ['Q, using its original 08:25 arrival time','P, because it arrived before the ready urgent requests','R, because Q became ready only at 09:00','S, because it is the earliest urgent request','Q and R must be processed simultaneously'],
 'Exclude S. Ready urgent Q and R precede P, and Q retains 08:25 rather than its 09:00 clarification time.']
]],
['Receiving discrepancies','R24',`Apply the following fictional receiving rules to unopened cartons. The receiving clerk records a disposition, not a technical judgment about the goods.

First check for a broken security seal or an unreadable supplier code. Either condition requires QUARANTINE and referral to the receiving lead. Do this before comparing counts. An urgent delivery and a purchase-order signature cannot override quarantine. Leave the stock-entry record incomplete until the lead provides a new written disposition.

For a carton that passes this first check, compare the counted quantity with the quantity on the purchase order. Calculate the absolute difference as a percentage of the ordered quantity. A difference of 2% or less is within tolerance. An over-delivery within tolerance can be accepted in full. A short delivery within tolerance can be accepted as a partial receipt. Record the actual counted quantity in either case; never change the purchase order to make the counts agree.

A difference greater than 2% requires COUNT REVIEW. Repeat the count independently. If the second count agrees with the first, refer the discrepancy to the lead; do not accept the carton merely because two counts agree. If the counts differ, obtain a third count before any acceptance decision. This instruction does not specify how a third count is resolved, so do not infer an acceptance rule from it.

Accepted cartons go to stock entry. Quarantined cartons and cartons awaiting count review never enter available stock, even when urgently needed.`,[
['A sealed carton with a readable code contains 196 parts against an order for 200. A second clerk is available. What disposition is required under these rules?',
 ['Accept a partial receipt and record 196 parts','Start COUNT REVIEW because any shortage is outside tolerance','Accept a full receipt and record the ordered 200','Quarantine the carton until a supervisor signs','Require a third count before recording any receipt'],
 'The shortage is 4/200 = 2%, exactly within tolerance. Accept a partial receipt of the actual 196; a second count is not required.'],
['An urgent carton has a broken security seal. Its readable purchase order is for 500 parts and its count is exactly 500. What happens first?',
 ['Quarantine it and refer it to the receiving lead','Accept it because the quantity matches exactly','Complete stock entry, then notify the lead','Repeat the count independently before considering the seal','Accept it if the purchase order is signed'],
 'The broken seal triggers the first check before count comparison. Matching quantities and urgency cannot override quarantine.'],
['A sound, correctly labelled carton contains 306 parts against an order for 300. How should the clerk record an accepted receipt?',
 ['Accept the full carton and record 306','Accept only 300 and discard the extra six','Record 300 after changing the counted quantity','Send it to COUNT REVIEW because 306 exceeds 300','Quarantine it because over-deliveries are never accepted'],
 'Six extra parts are 2% of 300, within tolerance. The rule accepts the full over-delivery and records the actual 306.'],
['An eligible carton is ordered as 100 units. Two independent counts both give 95. The delivery is urgently needed. What is the next action?',
 ['Refer the confirmed discrepancy to the lead without accepting the carton','Accept 95 because the independent counts agree','Accept 100 because urgency permits the ordered quantity','Obtain a third count because every discrepancy needs three counts','Change the purchase order to 95 and enter stock'],
 'The 5% difference exceeds tolerance. Matching repeat counts require lead referral, not automatic acceptance. A third count is specified only when the first two counts differ.']
]],
['Document revision control','D32',`Use these rules when updating a fictional maintenance instruction. The current published copy remains in use until a replacement is formally published, except when an error notice explicitly withdraws it.

Classify the proposed change before preparing an approval route. A spelling or punctuation correction that does not change meaning is EDITORIAL. A change to a measurement, action sequence, acceptance limit or equipment category is TECHNICAL, even if only one character changes. If a request contains both kinds, treat the entire request as TECHNICAL. The requester cannot choose the shorter route by describing a change as minor.

For an EDITORIAL change, prepare a corrected copy, obtain the document lead's approval and publish it under the existing version number with a new correction date. No new peer review is required. Retain the earlier copy in the archive marked superseded.

For a TECHNICAL change, prepare a draft, obtain an independent peer review, assign the next version number, obtain the document lead's approval, then publish. Never assign the new version before peer review. A person who drafted the change cannot provide its independent review. If review results in another technical alteration, repeat the peer review before proceeding.

An error notice marked WITHDRAW NOW makes the current copy unavailable immediately. It does not approve the replacement or waive any review. Until the replacement is published, mark requests for that instruction WAIT rather than distributing an unpublished draft.`,[
['A requester corrects two spelling errors and changes a clearance from 12 mm to 13 mm. They call the request editorial because only one digit changes. Which approval route applies?',
 ['The full TECHNICAL route for the entire request','The EDITORIAL route because most changes are spelling corrections','Publish the spelling changes and silently include the new measurement','Lead approval alone because the measurement changes by only 1 mm','Use the existing version and omit approval'],
 'Any measurement change is technical, and mixed requests use the technical route. The number of characters and the requester label do not change the classification.'],
['A technical draft has just completed independent peer review without further changes. What step comes next?',
 ['Assign the next version number','Publish it under the old version number','Obtain another review from the drafter','Archive the current copy before assigning any number','Distribute the draft while waiting for review'],
 'The stated sequence is draft, independent peer review, next version number, lead approval, publication. Lead approval is still required after numbering.'],
['A spelling-only correction leaves the meaning unchanged. What combination is required for publication?',
 ['Lead approval, the existing version number and a new correction date','Independent peer review and the next version number','The drafter signature instead of lead approval','Lead approval and the next version number without a correction date','A new correction date only, with approval optional'],
 'Editorial changes need lead approval, retain the version number and receive a new correction date. They do not require a new peer review.'],
['The current instruction receives WITHDRAW NOW. A replacement draft exists but has not passed peer review. A user requests a copy. What should document control do?',
 ['Withhold the current copy and mark the request WAIT','Distribute the draft because withdrawal approves its use','Continue distributing the withdrawn copy until publication','Let the drafter approve the replacement as its independent reviewer','Publish the draft immediately with a new correction date'],
 'Withdrawal makes the old copy unavailable immediately. It does not approve the draft; the request waits until the replacement completes its route and is published.']
]],
['Workstation reservations','B46',`Use this reservation system for a training centre with four workstations. Each reservation occupies the whole stated time interval. Consecutive reservations may meet at the same boundary time only after the required turnaround has been allowed.

Workstation A supports assembly only. B supports assembly and measurement. C supports measurement only. D supports demonstrations only. A demonstration must use D, even if it includes assembly or measurement. No other station may substitute for D. Regular jobs cannot use D.

Allow ten minutes after each completed reservation on A, B or C for turnaround before the next reservation starts. D needs twenty minutes. The turnaround also applies when two consecutive reservations belong to the same team. A station shown as free from 09:00 has already completed its previous turnaround; no extra initial delay is needed.

For a regular assembly job, prefer A. Use B only if A cannot accommodate the entire requested interval; never split one job between stations. For a measurement job, choose the eligible station with the earliest feasible start. If B and C can start together, choose C to keep B available for assembly. A request may start later than requested only when the requester has explicitly allowed a delay.

When no station can meet a request under these rules, place it on the wait list without altering an existing booking. Urgent status changes the order in which waiting requests are contacted, but does not authorize overlap, a shorter turnaround, a different category or an unapproved delayed start.`,[
['An assembly job requests 09:00–09:40 with no delay allowed. A is booked from 09:45; B is free for the whole morning. Neither has a preceding booking needing turnaround. Where should the job go?',
 ['B, because A cannot also provide the required ten-minute turnaround','A, because its booking starts after the job ends','D, because assembly can use a demonstration station when urgent','Split the job between A and B','Wait-list it because assembly must always use A'],
 'A would need 09:40–09:50 turnaround, overlapping its 09:45 booking. B is a permitted substitute when A cannot fit the full reservation and turnaround.'],
['A measurement job requests a 09:00 start and permits delay. B and C each have a reservation ending at 09:00. What is the earliest assignment?',
 ['C at 09:10','B at 09:00','C at 09:00','B at 09:20','A at 09:10'],
 'Both eligible stations become ready after ten-minute turnaround at 09:10. The tie goes to C. A does not support measurement.'],
['A demonstration includes measurement. D is booked until 10:00; B is free. The request is for 10:05 and no delay is allowed. What action applies?',
 ['Wait-list the request','Assign B at 10:05 because it supports measurement','Assign D at 10:05 because the previous booking has ended','Assign D at 10:20 without asking about delay','Assign C at 10:05 to keep B available'],
 'Demonstrations must use D, which needs turnaround until 10:20. The requested 10:05 start cannot be met and a delay has not been allowed.'],
['A is free from 09:00. B is also free from 09:00. A regular assembly job requests 09:00–09:30; no later booking limits either station. Which assignment follows the preference rule?',
 ['A at 09:00','B at 09:00 because it supports more categories','A at 09:10 after an extra initial turnaround','D at 09:00 because it is not reserved','B at 09:10 to preserve A for future work'],
 'The published free-from time already includes earlier turnaround. A fits the whole job and is the required preference for regular assembly.']
]],
['Storage and exposure records','S58',`Apply these fictional storage rules to sealed training materials. The table values below are the complete requirements for this exercise; do not add outside handling rules.

Material M: store from 4°C through 18°C inclusive on a dry shelf.
Material N: store from 10°C through 24°C inclusive; shelf dampness is unrestricted.
Material P: store at any temperature on a dry shelf.

A carton may enter a shelf location only if both its material requirements and the shelf's recorded conditions are satisfied. Use the latest reading taken within the preceding sixty minutes, including a reading exactly sixty minutes old. If the latest reading is older, do not assign that shelf until a fresh reading is recorded. Never use an older favourable reading in place of a newer unfavourable one.

For a mixed carton, every material inside must qualify for the same shelf. Do not separate its contents without a written split authorization. A split authorization permits separate shelf assignments, but does not waive temperature, dryness or reading-age requirements for either part.

If no eligible shelf is available, leave the carton on the receiving cart marked WAIT. Once assigned, record shelf ID, reading time and actual placement time. The placement time must not replace the reading time.

If a newly recorded condition makes an occupied shelf ineligible for its material, mark the affected carton MOVE REQUIRED and arrange a qualifying shelf or the WAIT cart. Do not leave it recorded as compliant merely because its original placement was valid.`,[
['At 11:00, a dry shelf has a latest temperature of 18°C recorded at 10:00. A sealed mixed carton contains M and N. No split is authorized. Is this shelf eligible?',
 ['Yes, both materials qualify and the reading is exactly sixty minutes old','No, M requires a temperature below 18°C','No, a reading exactly sixty minutes old is already invalid','Only for N, so the mixed carton must be separated immediately','No, mixed cartons always require split authorization'],
 '18°C is within both ranges; the shelf is dry, and a reading exactly sixty minutes old remains acceptable. No split is needed for a common eligible shelf.'],
['At 11:00, a dry shelf was 16°C at 10:10 and 22°C at 10:50. A carton contains only M. Which action is permitted?',
 ['Use another qualifying shelf or mark the carton WAIT','Use this shelf based on the favourable 10:10 reading','Use it because dryness overrides M temperature limits','Place it and record 10:10 as the latest reading','Use it if the placement time is recorded as 10:50'],
 'The newer 22°C reading exceeds M upper limit. The older favourable reading cannot be substituted. A different qualifying shelf or WAIT is required.'],
['A mixed carton contains N and P. The only shelf is damp at 12°C with a fresh reading. No split authorization exists. What should happen?',
 ['Leave the entire carton on the receiving cart marked WAIT','Store the entire carton because N permits dampness','Separate P and store N without obtaining authorization','Store P only because its temperature is unrestricted','Assign the shelf and omit the dampness from the record'],
 'P requires a dry shelf, so the common location fails for the mixed carton. Without split authorization the contents cannot be separated; the whole carton waits.'],
['M was validly placed on a dry 15°C shelf at 09:00. At 09:30 a new recorded temperature is 20°C. What must the clerk do?',
 ['Mark MOVE REQUIRED and arrange an eligible shelf or the WAIT cart','Leave it recorded as compliant because the original placement was valid','Replace the new reading with the original 15°C reading','Change only the placement time to 09:30','Keep it there because 20°C is acceptable for N'],
 'M is now outside its 18°C upper limit. New conditions require a move decision; original compliance and another material range do not authorize leaving the record unchanged.']
]],
['Job pack readiness','J63',`Use the following rules to assemble fictional training job packs. The four stages are ordered: CHECK, MATCH, APPROVE and RELEASE. A pack may not skip a stage merely because a later signature is already present.

At CHECK, confirm that the task sheet, parts list and drawing are present. The task sheet and drawing must show the same job number. A missing document or conflicting job number sends the pack to CORRECTION. Keep it out of the ready queue until the problem is corrected.

At MATCH, compare the drawing revision against the current revision register. A higher-looking revision code is not proof of currency: the register is the authority. If the register cannot be accessed, mark the pack WAIT FOR REGISTER. Do not accept a verbal statement as a substitute. If the drawing is outdated, return it for correction.

At APPROVE, the coordinator signs only after CHECK and MATCH have been recorded as complete. A signature entered before those records is premature and must be obtained again after both stages are complete. At RELEASE, add the release time and transfer the pack to the ready queue. An approved pack without a release time is not yet in that queue.

After any document is replaced, repeat CHECK and MATCH for the whole pack and obtain a new approval; the release time must also be entered again. An express label gives priority only among packs already in the ready queue. Correction or replacement does not preserve an old approval.`,[
['A signed express pack contains a task sheet for job 410 and a drawing for job 401. All three required documents are present. What disposition applies first?',
 ['Send it to CORRECTION because the job numbers conflict','Release it because all documents and a signature are present','Move directly to MATCH because revision matters more than job number','Enter a release time and flag the mismatch for later','Accept it if the drawing revision looks newer'],
 'CHECK fails on conflicting job numbers. A signature or express label cannot authorize skipping this stage.'],
['A pack passes CHECK. Its drawing is marked revision F, but the current register is temporarily inaccessible. The requester says F is current. What is required?',
 ['Mark WAIT FOR REGISTER','Accept F because later letters are always current','Obtain coordinator approval instead of checking the register','Release it with a note that the requester confirmed currency','Repeat CHECK until the drawing number changes'],
 'MATCH relies on the register, not the appearance of the code or a verbal statement. The pack waits until the register can be checked.'],
['CHECK and MATCH are complete. The coordinator signature was entered before either stage was recorded. The pack has no release time. What must happen before release?',
 ['Obtain a new coordinator signature, then enter the release time','Use the existing signature and enter only the release time','Enter a release time first, then repeat MATCH','Move to the ready queue because all three marks now appear','Change the old signature date without obtaining new approval'],
 'The earlier signature was premature. A fresh signature must follow the completed checks, and RELEASE then requires the time entry.'],
['A released pack receives a replacement parts list. Its job number and drawing revision appear unchanged. Which route is required?',
 ['Repeat CHECK and MATCH, obtain new approval and enter a new release time','Repeat CHECK only and retain the old approval','Keep it released because the drawing was not replaced','Obtain a new approval without repeating either check','Change the parts list date and preserve the old release time'],
 'Replacement of any document triggers the complete recheck and approval route, even if the obvious identifiers appear unchanged.']
]],
['Dispatch cutoffs','T71',`Use this fictional dispatch procedure for training parcels. All times refer to the same local day. A stated cutoff is inclusive: a parcel completing its required checks exactly at the cutoff is on time.

Route North departs at 14:00 and has a ready cutoff of 13:20. Route South departs at 15:00 and has a ready cutoff of 14:10. A parcel must be assigned to its destination's route; a later departure on another route is not a substitute.

A regular parcel is READY only after its address and route have been checked and its dispatch record signed. A FRAGILE parcel additionally needs a packing review before that signature. A parcel missing any requirement is not READY, even if physically on the loading bench. Use the time at which the last required step is completed as its ready time; the arrival time at the bench is not relevant to the cutoff.

If a parcel misses its route cutoff, label it NEXT DAY unless a written late-loading authorization names that parcel and that day's route. Late loading is allowed only when all READY requirements are met and this authorization is received no later than ten minutes before departure. An urgent label alone is not authorization.

If a North parcel qualifies for late loading, it remains on North. Record both the actual ready time and the authorization time. Do not backdate either record or apply one parcel's authorization to a second parcel. After the late-loading deadline, the parcel goes NEXT DAY even if the vehicle has not yet departed.`,[
['A regular North parcel completes its address and route checks at 13:10 and receives its dispatch signature at exactly 13:20. Does it need late-loading authorization?',
 ['No, its ready time meets the inclusive North cutoff','Yes, every parcel signed at the cutoff is late','No, because North departs at 14:00 regardless of ready time','Yes, because the first check must occur forty minutes before departure','Only if it arrived at the loading bench before 13:10'],
 'The last required step is the 13:20 signature. That ready time is exactly the inclusive North cutoff, so authorization is unnecessary.'],
['A FRAGILE South parcel has its address and route checked at 14:00. Packing review finishes at 14:12 and the dispatch signature is entered at 14:15. No late authorization exists. What disposition applies?',
 ['NEXT DAY because the ready time is after 14:10','Dispatch today because the initial checks finished before 14:10','Dispatch today because departure is not until 15:00','Use North because it has an earlier cutoff','Record 14:00 as its ready time and load it normally'],
 'All fragile requirements finish only at the 14:15 signature, after South cutoff. Early partial checks do not make it ready; without authorization it goes next day.'],
['A North parcel is fully READY at 13:35. Written late-loading authorization naming this parcel and route arrives at exactly 13:50. What is permitted?',
 ['Late-load it on North and record both actual times','Reject authorization because exactly ten minutes before departure is too late','Move it to South because its departure is later','Load it only after changing its ready time to 13:20','Apply the authorization to any North parcels arriving afterwards'],
 '13:50 is the inclusive ten-minute-before-14:00 deadline. This ready parcel has specific timely authorization; other parcels and routes are not covered.'],
['An urgent North parcel is READY at 13:40. Its specific late-loading authorization arrives at 13:51, while the vehicle is still present. What happens?',
 ['Label it NEXT DAY','Load it because the vehicle has not departed','Load it because urgent status extends the deadline','Record the authorization as 13:50 and load it','Send it on South without changing the destination'],
 'The authorization missed the 13:50 deadline by one minute. Neither vehicle presence nor urgency extends that deadline.']
]],
['Reading sequence validation','V82',`This fictional procedure determines whether a recorded training run may be filed as VALID. It evaluates written readings only and is not an operating instruction for real equipment.

Each run requires three readings in chronological order. The first-to-third interval must be at least ten minutes. Each reading must lie from 48 through 52 units inclusive. Apply these requirements before evaluating the spread; an out-of-range value cannot be made acceptable by averaging.

For a run meeting those requirements, calculate spread as the highest reading minus the lowest. A spread of 2 units or less passes directly. A spread greater than 2 but no greater than 4 requires a confirmation run. A spread above 4 would fail, but do not overlook that all readings must first meet the individual limits.

A confirmation run must use three entirely new readings under the same rules. It cannot reuse two original readings and replace only the least favourable value. To confirm the original run, the new run must meet the timing and individual limits and have a spread of 2 or less. A second spread requiring confirmation does not count as a pass; mark the record REVIEW rather than repeating indefinitely.

When confirmation succeeds, retain both runs and mark VALID AFTER CONFIRMATION. When the first run passes directly, mark VALID. Missing readings, a short interval or an out-of-range value requires REVIEW. A supervisor signature confirms the recorded disposition but cannot change a REVIEW into VALID.`,[
['A run records 48 units at 09:00, 50 at 09:05 and 50 at 09:10. What disposition follows?',
 ['VALID because all readings and timing qualify and the spread is 2','REVIEW because 48 is below the inclusive lower limit','Require confirmation because the average is below 50','Require confirmation because a spread of exactly 2 is too large','REVIEW because each consecutive reading must be ten minutes apart'],
 'The total first-to-third interval is ten minutes, all values are within 48–52, and the spread is exactly 2. The requirement is not ten minutes between each pair.'],
['A ten-minute run gives 48, 50 and 52. What is the required next step?',
 ['Collect a completely new three-reading confirmation run','File VALID because the average is 50','Replace 48 with one new reading and keep the other two','Fail immediately because a spread of 4 is never confirmable','Obtain a supervisor signature to avoid confirmation'],
 'All individual readings qualify, but spread is 4. That lies in the confirmation band above 2 through 4; a complete new run is required.'],
['The first run required confirmation. Its new confirmation readings are 49, 50 and 51 over eleven minutes. What should be recorded?',
 ['VALID AFTER CONFIRMATION, retaining both runs','VALID, deleting the original run','REVIEW because eleven minutes exceeds the timing limit','A third run because the confirmation spread is exactly 2','The average only, omitting the individual readings'],
 'The confirmation meets the minimum ten-minute interval, individual limits and spread of 2. It validates after confirmation, and both runs must remain.'],
['Readings of 47, 49 and 49 are taken over twelve minutes. Their spread is 2, and a supervisor offers to sign. What is the correct disposition?',
 ['REVIEW because one reading is outside the individual limits','VALID because the spread is within 2','VALID AFTER CONFIRMATION because a signature is available','VALID because the average is within the allowed range','Require confirmation only if the supervisor declines to sign'],
 'The 47 reading fails the initial individual-limit check. A small spread, acceptable average or signature cannot turn that record into VALID.']
]],
['Temporary access records','A93',`Apply these fictional rules to training-room access cards. A card alone is not proof that every room is authorized. The access clerk must use the current roster for each room requested.

Before considering the roster, check the expiry date and the lost-card register. An expiry date remains valid through the end of that calendar date. A card in the lost-card register is BLOCKED even when its printed expiry date is still valid. A blocked card requires referral to the access lead and cannot be reactivated by the room supervisor's verbal agreement.

For an unblocked, unexpired card, compare each requested room with the roster. An authorization with a stated start and end time includes the start but excludes the end: 09:00–12:00 permits entry at 09:00 but not at 12:00. Being authorized for Room 1 does not imply authorization for Room 2.

A visitor entry additionally requires a named escort who is on the current escort list for that room. A permanent employee with roster authorization does not need an escort. Missing visitor escort details send the request back for clarification; they do not by themselves mark the card BLOCKED.

Record a separate access decision for each requested room. If one room is denied, do not automatically deny another room that independently meets every requirement. Conversely, one permitted room cannot override a denial for another. A corrected escort detail may change a visitor decision after rechecking all requirements, but it cannot override expiry or the lost-card register.`,[
['A visitor has an unexpired card listed in the lost-card register. Their room authorization and listed escort are otherwise valid. What is the first disposition?',
 ['BLOCKED and referral to the access lead','Permit entry because the escort is listed','Return only the escort details for clarification','Permit entry if the room supervisor agrees verbally','Permit Room 1 but block only Room 2'],
 'Lost-card registration takes priority over otherwise valid authorization and escort details. The card is blocked and needs lead referral.'],
['A permanent employee has an unblocked card expiring today. At exactly 12:00 they request a room authorized on the roster from 09:00 to 12:00 today. What is the decision?',
 ['Deny this room because the authorization interval has ended','Permit entry because both expiry and authorization end times are inclusive','Block the card because an expiry date is invalid at the start of that day','Permit entry if an escort is available despite the expired room interval','Return the request because all permanent employees require an escort'],
 'The card remains valid today, but the room interval excludes its 12:00 endpoint. An escort cannot extend that authorization.'],
['A visitor has a valid unblocked card and current room authorization. Their named escort is not on that room escort list. What should happen?',
 ['Return the request for corrected escort details without marking the card BLOCKED','Mark the card BLOCKED in the lost-card register','Permit entry because naming any escort meets the rule','Treat the visitor as a permanent employee','Permit entry if the visitor is authorized for another room'],
 'Visitors need an escort listed for the requested room. Missing qualifying details require clarification, not a lost-card block.'],
['At 10:00 a permanent employee has a valid unblocked card. The roster authorizes Room 1 from 09:00–11:00 but gives no Room 2 authorization. The request covers both rooms. What decisions apply?',
 ['Permit Room 1 and deny Room 2','Deny both rooms because one requested room is unauthorized','Permit both rooms because the card and one authorization are valid','Permit Room 2 only if Room 1 is entered first','Return the whole request until an escort is named'],
 'Each room is decided independently. Room 1 qualifies at 10:00; Room 2 has no authorization. A permanent employee needs no escort.']
]],
['Service request routing','Q105',`Use this fictional desk-routing procedure for training service requests. The desk handles documents and appointments; it does not authorize repair work.

Each request must give a location code, asset ID and contact number. If an asset ID is duplicated in the register, route the request to ID REVIEW before considering any other category. Keep its status PENDING ID until the register lead resolves the duplicate in writing. A supplied contact number or an urgent label does not resolve a duplicate.

If no duplicate is present but a required detail is missing, route to CLARIFICATION. Requests leave that queue only when all details are supplied. Preserve the original arrival time after clarification. Requests released from ID REVIEW, however, receive a new queue time equal to the written resolution time; do not use their original arrival time for subsequent priority ties.

Complete, resolved requests are categorized by the reported symptom. A display-only problem goes to Desk A. A connection-only problem goes to Desk B. A request reporting both goes to Desk C; it must not be split between A and B. A request reporting neither symptom goes to the general desk.

At each desk, process ready urgent requests before ready routine requests, then the earliest applicable queue time within that priority. Priority is evaluated separately at each desk. A request waiting in ID REVIEW or CLARIFICATION is not ready and cannot displace a ready request merely because it arrived earlier. A referral names the correct desk but does not by itself confirm that a service appointment has been booked.`,[
['An urgent request reports a display problem, omits the contact number and has a duplicated asset ID. Where must it be routed first?',
 ['ID REVIEW with status PENDING ID','CLARIFICATION because the contact number is missing','Desk A because the display symptom fixes the route','Desk C because there are two administrative problems','The general desk because the request is urgent'],
 'The duplicate-ID rule explicitly precedes missing-detail and symptom routing. Neither urgency nor knowing the symptom removes that requirement.'],
['A complete request has a resolved, unique asset ID and reports both a display problem and a connection problem. What is the correct referral?',
 ['Desk C as one request','Desk A first, followed by Desk B','Separate simultaneous requests to A and B','The general desk because no single symptom applies','ID REVIEW because two symptoms imply a duplicate'],
 'The combined symptom has its own route, Desk C, and the procedure expressly prohibits splitting the request.'],
['Two ready urgent requests are at Desk A. X arrived at 08:00 but left ID REVIEW following written resolution at 09:00. Y arrived complete at 08:40. Which comes first?',
 ['Y, because X queue time becomes 09:00','X, because its original arrival was 08:00','X, because requests leaving ID REVIEW always take priority','Both simultaneously because urgency creates a tie','Neither, because all resolved duplicates remain permanently pending'],
 'ID REVIEW resets the queue time to written resolution, so X uses 09:00. Y at 08:40 is earlier within the same ready urgent priority.'],
['Routine request M for Desk B arrived 08:10 and supplied its missing contact number at 09:05. Routine N for the same desk arrived complete at 08:30. Both are now ready, with no duplicates. Which is first?',
 ['M, using its retained original 08:10 arrival','N, because M became ready only at 09:05','N, because clarified requests always lose their original arrival time','M only if it is relabelled urgent','Neither until the register lead supplies a resolution time'],
 'Clarification preserves original arrival time, unlike ID REVIEW. M therefore precedes N within the same desk and priority.']
]]
];
