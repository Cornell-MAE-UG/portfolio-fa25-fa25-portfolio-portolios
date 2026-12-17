---
layout: project
title: "Compliant Is Not the Same as Safe: The Boeing 737 MAX"
description: Engineering Ethics Analysis
technologies: [Luegenbiehl Framework, ASME Code of Ethics]
image: /assets/images/boeing crash.jpg
---

The Boeing 737 MAX shows that an aircraft can pass certification and still expose people to a danger they cannot see or control. Two crashes, Lion Air Flight 610 in October 2018 and Ethiopian Airlines Flight 302 in March 2019, killed 346 people [\[1\]](#references). As a mechanical and aerospace engineering student, I use the Luegenbiehl framework to ask what the people with authority over this design should have done.

## Background

The MAX began as a business response to competition. After Airbus launched the A320neo in December 2010, Boeing chose to put new engines on the existing 737 rather than design a new aircraft [\[1\]](#references). Reusing a proven airframe saved time and money and promised airlines a familiar airplane.

That choice had technical consequences. The larger engines had to sit farther forward and higher, which changed the aircraft's tendency to pitch up in certain flight conditions. Boeing added the Maneuvering Characteristics Augmentation System (MCAS), software that automatically moved the horizontal stabilizer to push the nose down.

MCAS relied on a single angle-of-attack (AOA) sensor, even though the aircraft carried two. In 2016 Boeing expanded the system's authority at low speed, and it then sought and received FAA approval to remove MCAS from the flight crew operations manual [\[1\]](#references). In both accidents, faulty sensor data caused MCAS to push the nose down repeatedly.

Each decision could be defended on its own. Together they produced a tightly coupled system: one failed sensor could trigger repeated automated action that the crew had not been told about.

## Ethical questions, scope, and evidence

I began with ten ethical questions about the case, covering safety, cost and schedule pressure, assumptions about pilots, disclosure, delegated certification, and unequal exposure to risk. I narrowed them to three that name a decision, a decision-maker, and a moment when a different choice was possible.

1. **Approval.** Should Boeing certification engineers have approved the 737 MAX despite MCAS relying on a single AOA sensor and the risks of repeated activation?
2. **Disclosure.** Before the MAX entered service, what MCAS information should Boeing's documentation decision-makers have given pilots and airlines?
3. **Delegation.** How should Boeing's Authorized Representatives (ARs), employees who review designs on the FAA's behalf, balance duties to the FAA, their employer, and the public under commercial pressure?

These three sit upstream of much of the rest. They determine what gets tested, what regulators examine, and what pilots know when something goes wrong. My scope is design, certification, and disclosure before the accidents. I do not assess the actions of the accident crews or maintenance personnel.

### Evidence about the system

- A Boeing test pilot in a 2012 simulator session took more than 10 seconds to respond to uncommanded MCAS activation and described the outcome as catastrophic [\[1\]](#references).
- In December 2015, a Boeing AR asked whether MCAS was vulnerable to a single sensor failure. The aircraft was still delivered with that design [\[1\]](#references).
- In August 2017, Boeing learned that the AOA Disagree alert did not work on most MAX aircraft because it was tied to an optional display. It delivered about 200 of them before the Lion Air crash without fixing this [\[1\]](#references).
- The National Transportation Safety Board (NTSB) found that assumptions about how pilots would respond did not account for the multiple simultaneous alerts the crews faced [\[2\]](#references).

### Evidence about the organization

- The House investigation describes a shift after the 1997 McDonnell Douglas merger from solving engineering problems toward financial performance [\[1\]](#references).
- A 2011 contract required Boeing to discount each MAX sold to Southwest Airlines by at least $1 million if pilots needed simulator training [\[1\]](#references).
- In a 2016 internal survey, 39% of responding Boeing ARs perceived "undue pressure" [\[1\]](#references).
- Boeing obtained an FAA exception so the MAX did not need a modern engine indicating and crew alerting system (EICAS), after citing cost and schedule risk [\[1\]](#references).
- The House committee also reported cases where FAA managers overruled the agency's own technical experts in Boeing's favor [\[1\]](#references).

## Assumptions and definitions

### What is missing, and what I assume

The public record does not show everything, so my analysis rests on these assumptions.

First, we do not know the exact pressures on individual ARs. Given the AR survey and the competition with Airbus, I assume schedule pressure affected at least some of their judgments. Second, we do not know what pressure executives felt from the board. The post-merger culture and the contract penalties suggest that financial performance weighed heavily on program decisions. Similarly, I do not know how Boeing compared the costs of a new design with an update, but its 2011 reversal toward re-engining the 737 suggests that expected savings and speed strongly favored the update.

It is also unclear why FAA managers sided with Boeing. Based on the pattern of overruled technical staff, I assume that close working ties and reliance on delegation weakened independent judgment. Finally, no one can know for certain whether a new type certificate would have produced a safer aircraft. I assume it probably would have forced a broader look at interactions between systems, partly because a Boeing engineer disputed the contrary conclusion of a Department of Transportation special committee [\[1\]](#references).

These are inferences, not findings. In particular, a new type certificate is a debatable remedy: the special committee concluded it would not have produced a safer airplane.

### What the key words mean

The judgment changes with the definition. I compare how Boeing, as suggested by its actions, the victims' families, and the FAA might each understand five terms. These are my interpretations, not their official statements.

**Safety.** Boeing might see safety as meeting requirements while managing technical risk. Victims' families might expect every reasonable precaution, with life ahead of profit and deadlines. The FAA might focus on whether designs, training, and procedures meet standards.

**Accountability.** For Boeing, this could mean correcting problems through established processes. For families, it means decision-makers explaining their roles and facing consequences. For the FAA, it could mean ensuring that the manufacturer complies.

**Integrity.** Boeing might define integrity as following professional standards and company policy, while families would expect it to put human welfare first and admit mistakes. For the FAA, it means independent judgment free of improper industry influence.

**Responsibility.** Boeing's version is delivering aircraft that meet standards and contracts. The families' version is preventing foreseeable harm. The FAA's is overseeing certification and enforcing rules.

**Justice.** Boeing might regard compensation and legal settlements as enough. Families may also seek truth and meaningful accountability, while the FAA might emphasize consistent enforcement of aviation law.

If safety means compliance, a certified aircraft is a safe one. I reject that definition. In this essay, safety means that foreseeable failures, including the human response to them, will not lead to catastrophe. Responsibility means preventing foreseeable harm, not only completing an assigned task.

## Ethical analysis

In all three questions, public safety should come first. The ASME Code of Ethics asks engineers to use their skill for human welfare, to be honest and impartial, and to hold public safety, health, and welfare paramount (Canon 1) [\[3\]](#references).

Risk and power were unevenly distributed. Boeing management, engineers, and certifiers controlled the design and what was disclosed. Passengers and pilots bore the consequences with little knowledge and no say. That imbalance raises the duty of those with control.

### Question 1: Should engineers have approved the design?

**No, not as it stood.** Approval should have waited until MCAS used redundant sensor input, limited repeated activation, and was tested against realistic pilot responses.

The main conflict is between Canon 1 and Canon 4, which asks engineers to act as faithful agents of their employer. Competence also matters (Canon 2): an engineer reviewing one subsystem should not vouch for aircraft-level behavior without the information to judge it. Faithful service cannot include approving a foreseeable catastrophic risk. ASME's published criteria for interpreting the canons say engineers should not approve designs that are unsafe, and should warn the employer of the consequences when overruled on a safety matter [\[4\]](#references).

One objection is that the design met the certification process, and that trained pilots were expected to counter a runaway stabilizer. But that expectation was itself an untested safety assumption. A system that is safe only if a surprised crew reacts correctly, amid several alarms, needs evidence that crews can do so.

### Question 2: What should pilots and airlines have been told?

**Everything needed to recognize and recover from MCAS.** That means that MCAS existed, what triggered it, that it depended on one sensor, that it could activate repeatedly, how much it could move the stabilizer, how to stop it, how quickly a crew had to act, and that the AOA Disagree alert was inoperative on most aircraft. Training should have followed from that risk, including simulator training where testing showed a need.

Canon 1 and Canon 7, which requires objective and truthful public statements, point the same way. Principle II adds honesty and fidelity to the public as well as the employer. The competing interest was commercial: more disclosure could have meant more training, higher cost, and a Southwest rebate. That interest does not justify withholding information a crew needs to survive. The exact wording could reasonably depend on what was known at the time, but the existence of the system could not.

### Question 3: How should Authorized Representatives balance their duties?

**As representatives of the FAA and the public first, whenever they act in that role.** An AR is paid by the manufacturer but exercises the regulator's authority. Loyalty to the employer (Canon 4) includes avoiding conflicts of interest, and it cannot override that public trust.

In practice, an AR facing a credible safety concern should document it, refuse to make a compliance finding the evidence does not support, and raise it directly with the FAA if it is not resolved. The December 2015 single-sensor question shows why asking is not enough. A concern needs a path to an independent decision-maker.

This priority applies whenever serious public harm is at stake, whatever the competitive pressure and whether or not anyone intends harm. For lower-stakes disagreements, such as cost or style with no safety effect, an engineer can reasonably defer to the employer.

### Compliance is not enough

The MAX was certified. Certification shows that a process was completed, not that the integrated aircraft, with its software, alerts, manuals, and crews, behaves safely. Engineers remain accountable for real outcomes. I also do not think the case reduces to a few bad individuals: locally reasonable decisions, made under shared incentives, added up to a system-level risk.

## Constraints and solutions

The answers above are ideals. Real engineers faced limits that make those actions harder, and those limits show what has to change.

### Practical constraints

- **Career risk.** Refusing to approve a flagship program could cost an engineer advancement or a job.
- **Fragmented information.** Someone reviewing one subsystem might never see how sensor failure, software authority, alerts, and training combined.
- **Delegated oversight.** Boeing could assume the FAA would catch problems while the FAA relied on Boeing's analysis, so each could treat the other as the safeguard.
- **Competitive and contract pressure.** Schedule, the Airbus rivalry, and training penalties rewarded treating MCAS as a minor change.
- **Meeting the rules.** When a design satisfies written requirements, it is easy to believe the ethical duty has been met.

These constraints help explain individual choices and may reduce personal blame in some cases. They do not make the risk acceptable, and they reduce the responsibility of the organization least of all, because it created many of them. Ethical action should not depend on one person's willingness to risk a career.

### Prevention at three levels

At the **individual level**, engineers can respond to career risk and isolation by documenting safety concerns and the evidence behind them, practicing escalation before it is needed, and seeking advice through professional societies. They can also resist the idea that meeting the rules is enough by asking how the whole system behaves when one input is wrong.

At the **organizational level**, a safety review board that is independent of program schedules, with authority to stop approval, would counter competitive pressure and career risk. Aircraft-level hazard reviews visible to every subsystem team, along with testing of crew response under realistic alerts, would address fragmented information. Protected, anonymous reporting with a required written response to each safety concern would make speaking up less risky.

At the **systemic level**, ARs should be approved by the FAA and able to speak to it directly, and the FAA needs enough technical staff to check their work. Certification should examine cumulative changes and human factors, not only the changed parts. Disclosure of safety-critical automation should be mandatory, and international regulators should review it independently. Together, these measures target weak disclosure, delegated oversight, and the habit of treating compliance as the finish line.

Some reform has happened. The Aircraft Certification, Safety, and Accountability Act of December 2020 changed FAA oversight of delegated employees, made it unlawful to apply undue pressure on them, and required manufacturers to adopt safety management systems [\[5\]](#references). Its value depends on enforcement, funding, and company culture.

I would keep some delegation rather than end it outright. Manufacturers hold detailed expertise the FAA cannot easily replace, but delegation is defensible only with real independence and verification.

## Conclusion

Boeing's engineers should not have approved MCAS as designed, pilots should have been told what it did, and Authorized Representatives should have put the public first. The reasons are the same in each case: the people exposed to the risk could not see or control it, and the people who could had a duty that went beyond compliance.

Justice also remains unsettled. The Department of Justice charged Boeing in 2021 with conspiracy to defraud the United States, later reached a non-prosecution agreement, and the charge was dismissed in November 2025. The Fifth Circuit rejected victims' families' challenge in 2026 [\[6\]](#references). A legal case can end while the questions of truth and accountability that families care about stay open.

The lesson I take into my own career is to treat ethics as a design constraint. That means asking what happens when a sensor lies, who has not been told, and whether I would sign my name if the people on board could see everything I see.

## References

1. U.S. House Committee on Transportation and Infrastructure. [*Final Committee Report: The Design, Development & Certification of the Boeing 737 MAX*](https://democrats-transportation.house.gov/imo/media/doc/2020.09.15%20FINAL%20737%20MAX%20Report%20for%20Public%20Release.pdf). September 2020.
2. National Transportation Safety Board. [Safety recommendations to the FAA following the Lion Air and Ethiopian Airlines crashes](https://www.ntsb.gov/news/press-releases/pages/NR20190926.aspx) (announcing report ASR-19-01). September 2019.
3. ASME. [*Code of Ethics of Engineers*, Society Policy P-15.7](https://asme.org/getmedia/1d9d64bf-f6a7-4e75-a8f5-0cabd8c04269/P-15-7-Ethics_2.pdf). Revised October 2024.
4. ASME. [*Code of Ethics and Criteria for Interpretation of the Canons*](https://www2.sjsu.edu/people/burford.furman/docs/me195/ASME_Code_of_Ethics_1994.pdf). 1994 version.
5. Congressional Research Service. [*Legislative Reforms to Commercial Aircraft Certification*](https://sgp.fas.org/crs/misc/R46904.pdf), R46904.
6. U.S. Department of Justice. [*United States v. The Boeing Company*](https://www.justice.gov/criminal-fraud/case/united-states-v-boeing-company), case page.
